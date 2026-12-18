// ======================================
// 1. CUSTOM MOVING CURSOR
// ======================================

const dot = document.querySelector(".cursor-dot");
const ring = document.querySelector(".cursor-ring");

let mouseX = 0;
let mouseY = 0;
let ringX = 0;
let ringY = 0;

if (window.matchMedia("(pointer: fine)").matches && dot && ring) {

    document.addEventListener("mousemove", (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;

        dot.style.left = mouseX + "px";
        dot.style.top = mouseY + "px";
    });

    function animateCursor() {
        ringX += (mouseX - ringX) * 0.12;
        ringY += (mouseY - ringY) * 0.12;

        ring.style.left = ringX + "px";
        ring.style.top = ringY + "px";

        requestAnimationFrame(animateCursor);
    }

    animateCursor();

    document.querySelectorAll("a, button, .glass-card").forEach(element => {

        element.addEventListener("mouseenter", () => {
            ring.classList.add("hover");
        });

        element.addEventListener("mouseleave", () => {
            ring.classList.remove("hover");
        });

    });
}


// ======================================
// 2. TYPING ANIMATION
// ======================================

const typingElement = document.getElementById("typing");

const roles = [
    "Java Developer",
    "Software Developer",
    "Computer Science Graduate",
    "Java Full Stack Trainee"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    const currentRole = roles[roleIndex];

    if (!deleting) {

        typingElement.textContent =
            currentRole.substring(0, charIndex + 1);

        charIndex++;

        if (charIndex === currentRole.length) {
            deleting = true;
            setTimeout(typeEffect, 1200);
            return;
        }

    } else {

        typingElement.textContent =
            currentRole.substring(0, charIndex - 1);

        charIndex--;

        if (charIndex === 0) {
            deleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
        }

    }

    setTimeout(typeEffect, deleting ? 45 : 100);
}

typeEffect();


// ======================================
// 3. PARTICLE BACKGROUND
// ======================================

const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

let particles = [];

function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;

    canvas.style.width = window.innerWidth + "px";
    canvas.style.height = window.innerHeight + "px";

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    createParticles();
}

class Particle {

    constructor() {
        this.x = Math.random() * window.innerWidth;
        this.y = Math.random() * window.innerHeight;

        this.size = Math.random() * 2 + 0.5;

        this.speedX = (Math.random() - 0.5) * 0.5;
        this.speedY = (Math.random() - 0.5) * 0.5;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x < 0 || this.x > window.innerWidth) {
            this.speedX *= -1;
        }

        if (this.y < 0 || this.y > window.innerHeight) {
            this.speedY *= -1;
        }
    }

    draw() {
        ctx.beginPath();

        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);

        ctx.fillStyle = "#168cff";
        ctx.shadowBlur = 10;
        ctx.shadowColor = "#00e5ff";

        ctx.fill();
        ctx.shadowBlur = 0;
    }
}

function createParticles() {

    particles = [];

    const total = Math.min(
        Math.floor(window.innerWidth / 12),
        90
    );

    for (let i = 0; i < total; i++) {
        particles.push(new Particle());
    }
}

function connectParticles() {

    for (let i = 0; i < particles.length; i++) {

        for (let j = i + 1; j < particles.length; j++) {

            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;

            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 110) {

                ctx.beginPath();

                ctx.strokeStyle =
                    `rgba(0, 153, 255, ${1 - distance / 110})`;

                ctx.lineWidth = 0.5;

                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(particles[j].x, particles[j].y);

                ctx.stroke();
            }
        }
    }
}

function animateParticles() {

    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    particles.forEach(particle => {
        particle.update();
        particle.draw();
    });

    connectParticles();

    requestAnimationFrame(animateParticles);
}

resizeCanvas();
animateParticles();

window.addEventListener("resize", resizeCanvas);


// ======================================
// 4. SCROLL REVEAL ANIMATION
// ======================================

const revealObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("active");

            revealObserver.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.12
});

document.querySelectorAll(".reveal").forEach(element => {
    revealObserver.observe(element);
});


// ======================================
// 5. ACTIVE NAVBAR ON SCROLL
// ======================================

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");

const sectionObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            const currentId = entry.target.id;

            navLinks.forEach(link => {

                link.classList.toggle(
                    "active",
                    link.getAttribute("href") === "#" + currentId
                );

            });
        }

    });

}, {
    rootMargin: "-35% 0px -55% 0px"
});

sections.forEach(section => {
    sectionObserver.observe(section);
});


// ======================================
// 6. SCROLL PROGRESS BAR
// ======================================

const progress = document.getElementById("progress");

window.addEventListener("scroll", () => {

    const scrollTop = window.scrollY;

    const pageHeight =
        document.documentElement.scrollHeight - window.innerHeight;

    const percentage = pageHeight > 0
        ? (scrollTop / pageHeight) * 100
        : 0;

    progress.style.width = percentage + "%";

});


// ======================================
// 7. BACK TO TOP BUTTON
// ======================================

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }

});

backToTop.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// ======================================
// 8. 3D PROJECT CARD TILT
// ======================================

const projectCards = document.querySelectorAll(".project-card");

if (window.matchMedia("(pointer: fine)").matches) {

    projectCards.forEach(card => {

        card.addEventListener("mousemove", (e) => {

            const rect = card.getBoundingClientRect();

            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (centerY - y) / 20;
            const rotateY = (x - centerX) / 20;

            card.style.transform =
                `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;

        });

        card.addEventListener("mouseleave", () => {

            card.style.transform =
                "perspective(1000px) rotateX(0) rotateY(0)";

        });

    });

}


// ======================================
// 9. MAGNETIC BUTTON EFFECT
// ======================================

if (window.matchMedia("(pointer: fine)").matches) {

    document.querySelectorAll(".magnetic").forEach(button => {

        button.addEventListener("mousemove", (e) => {

            const rect = button.getBoundingClientRect();

            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            button.style.transform =
                `translate(${x * 0.12}px, ${y * 0.12}px)`;

        });

        button.addEventListener("mouseleave", () => {

            button.style.transform = "translate(0, 0)";

        });

    });

}


// ======================================
// 10. MOBILE NAVBAR AUTO CLOSE
// ======================================

const navItems = document.querySelectorAll(".nav-link");

navItems.forEach(link => {

    link.addEventListener("click", () => {

        const menu = document.getElementById("navMenu");

        const bootstrapMenu =
            bootstrap.Collapse.getOrCreateInstance(menu, {
                toggle: false
            });

        bootstrapMenu.hide();

    });

});


// ======================================
// 11. CONTACT FORM DEMO
// ======================================

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", (e) => {

    e.preventDefault();

    formMessage.textContent =
        "This is a demo form. Connect an email service to receive messages.";

    contactForm.reset();

});
