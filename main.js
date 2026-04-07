// Initialize Smooth Scroll (Lenis)
const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  direction: 'vertical',
  gestureDirection: 'vertical',
  smooth: true,
  mouseMultiplier: 1,
  smoothTouch: false,
  touchMultiplier: 2,
  infinite: false,
});

// Sync Lenis with GSAP ScrollTrigger
lenis.on('scroll', ScrollTrigger.update);

gsap.ticker.add((time) => {
  lenis.raf(time * 1000);
});

gsap.ticker.lagSmoothing(0);

// Context binding for ScrollTrigger to work optimally with Lenis
gsap.registerPlugin(ScrollTrigger);

// Custom Cursor Setup
const cursor = document.querySelector('.custom-cursor');
const follower = document.querySelector('.cursor-follower');

if (cursor && follower && window.matchMedia("(pointer: fine)").matches) {
  let mouseX = 0, mouseY = 0;
  let cursorX = 0, cursorY = 0;
  let followerX = 0, followerY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  // Smooth interpolation for the follower
  function renderCursor() {
    cursorX += (mouseX - cursorX) * 0.5;
    cursorY += (mouseY - cursorY) * 0.5;
    followerX += (mouseX - followerX) * 0.15;
    followerY += (mouseY - followerY) * 0.15;

    cursor.style.transform = `translate(${cursorX}px, ${cursorY}px)`;
    follower.style.transform = `translate(${followerX}px, ${followerY}px)`;

    requestAnimationFrame(renderCursor);
  }
  requestAnimationFrame(renderCursor);

  // Add hover state specifically for interactive elements
  const interactives = document.querySelectorAll('a, button, .menu-toggle, .project');
  interactives.forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
  });
}

// Initial Loading Animation
window.addEventListener("load", () => {
    // Reveal text in hero section
    const revealSpans = document.querySelectorAll('.reveal-text span');
    
    gsap.from(revealSpans, {
        y: '110%',
        rotate: 2,
        duration: 1.4,
        ease: 'power4.out',
        delay: 0.2,
        stagger: 0.15
    });

    gsap.from('.hero-tagline', {
        opacity: 0,
        y: 20,
        duration: 1.5,
        ease: 'power4.out',
        delay: 0.8
    });

    gsap.from('.navbar', {
        opacity: 0,
        y: -20,
        duration: 1.5,
        ease: 'power4.out',
        delay: 1
    });
});

// About Section Content Reveal
gsap.utils.toArray('.story-item').forEach(item => {
  gsap.from(item, {
    scrollTrigger: {
      trigger: item,
      start: "top 85%",
    },
    y: 40,
    opacity: 0,
    duration: 1.2,
    ease: "power3.out"
  });
});

// Horizontal scroll for work gallery on Desktop
if (window.innerWidth > 1024) {
  const workGallery = document.querySelector('.work-gallery');
  
  if (workGallery) {
      // Calculate total scroll distance based on gallery width beyond viewport
      const getScrollAmount = () => -(workGallery.scrollWidth - window.innerWidth + window.innerWidth * 0.2); // extra padding
      
      const tween = gsap.to(workGallery, {
         x: getScrollAmount,
         ease: "none"
      });

      ScrollTrigger.create({
          trigger: ".work",
          start: "top top",
          end: () => `+=${workGallery.scrollWidth}`, // scroll distance proportional to gallery width
          pin: true,
          animation: tween,
          scrub: 1, // smoothen scrub effect
          invalidateOnRefresh: true,
      });
  }

} else {
    // On Mobile/Tablet: Standard vertical fade up
    gsap.utils.toArray('.project').forEach(item => {
        gsap.from(item, {
            scrollTrigger: {
                trigger: item,
                start: "top 80%"
            },
            y: 40,
            opacity: 0,
            duration: 1,
            ease: "power2.out"
        });
    });
}

// Parallax/Fade out Hero content on scroll
gsap.to('.hero-content', {
  scrollTrigger: {
    trigger: '.hero',
    start: 'top top',
    end: 'bottom top',
    scrub: true
  },
  y: () => window.innerHeight * 0.3,
  opacity: 0,
  ease: "none"
});

// Contact Section Reveal
gsap.from('.contact-heading', {
    scrollTrigger: {
        trigger: '.contact',
        start: 'top 70%'
    },
    y: 50,
    opacity: 0,
    duration: 1.2,
    ease: "power3.out"
});
