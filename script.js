// Typewriter Effect
const typewriterElement = document.getElementById('typewriter');
const roles = [
    "C++ & Python Developer",
    "Data Analyst",
    "Full Stack Enthusiast",
    "Problem Solver"
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typeSpeed = 100;

function type() {
    const currentRole = roles[roleIndex];
    
    if (isDeleting) {
        typewriterElement.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
        typeSpeed = 50;
    } else {
        typewriterElement.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
        typeSpeed = 100;
    }

    if (!isDeleting && charIndex === currentRole.length) {
        isDeleting = true;
        typeSpeed = 2000;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        typeSpeed = 500;
    }

    setTimeout(type, typeSpeed);
}

// Reveal on Scroll & Animate Progress Bars
const sections = document.querySelectorAll('.section, .glass-card');
const progressBars = document.querySelectorAll('.progress');

const revealOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            if (entry.target.classList.contains('section') || entry.target.classList.contains('glass-card')) {
                entry.target.classList.add('fade-in');
            }
            
            const progress = entry.target.querySelector('.progress');
            if (progress) {
                const width = progress.getAttribute('data-width');
                progress.style.width = width;
            }
            
            if (entry.target.classList.contains('progress')) {
                const width = entry.target.getAttribute('data-width');
                entry.target.style.width = width;
            }
        }
    });
}, revealOptions);

sections.forEach(section => observer.observe(section));
progressBars.forEach(bar => {
    const targetWidth = bar.style.width;
    bar.setAttribute('data-width', targetWidth);
    bar.style.width = '0';
    observer.observe(bar);
});

// Mobile Menu Toggle
const menuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.getElementById('navLinks');

if (menuBtn) {
    menuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('mobile-open');
    });
}

// Active nav link on scroll
const navAnchors = document.querySelectorAll('.nav-link');
const sectionElements = document.querySelectorAll('.section');

window.addEventListener('scroll', () => {
    let current = '';
    sectionElements.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }
    });

    navAnchors.forEach(a => {
        a.classList.remove('active');
        if (a.getAttribute('href') === '#' + current) {
            a.classList.add('active');
        }
    });
});

// Initialize typewriter
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(type, 500);
});
