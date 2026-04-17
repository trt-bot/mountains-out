// Wait for DOM to load
document.addEventListener("DOMContentLoaded", () => {
    // 1. GSAP Hero Animations
    gsap.to(".hero-word", {
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out",
        delay: 0.2
    });

    gsap.to(".hero-sub", {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power3.out",
        delay: 0.7
    });

    gsap.to(".hero-cta", {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power3.out",
        delay: 0.9
    });

    // 2. Navbar Transition on Scroll
    const navbar = document.getElementById("navbar");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 150) {
            navbar.classList.add("nav-scrolled");
            navbar.classList.remove("nav-transparent");
        } else {
            navbar.classList.add("nav-transparent");
            navbar.classList.remove("nav-scrolled");
        }
    });
    // Set initial state
    if (window.scrollY > 150) {
        navbar.classList.add("nav-scrolled");
    } else {
        navbar.classList.add("nav-transparent");
    }


    // 3. Magnetic Buttons
    const magnets = document.querySelectorAll(".btn-magnetic");
    
    magnets.forEach((magnet) => {
        magnet.addEventListener("mousemove", (e) => {
            const rect = magnet.getBoundingClientRect();
            const h = rect.width / 2;
            const w = rect.width / 2;
            const x = e.clientX - rect.left - w;
            const y = e.clientY - rect.top - h;
            
            // Move item based on mouse pos
            gsap.to(magnet, {
                x: x * 0.2,
                y: y * 0.2,
                scale: 1.03,
                duration: 0.3,
                ease: "power2.out"
            });
        });
        
        magnet.addEventListener("mouseleave", () => {
            // Reset position
            gsap.to(magnet, {
                x: 0,
                y: 0,
                scale: 1,
                duration: 0.5,
                ease: "elastic.out(1, 0.3)"
            });
        });
    });

    // 4. Diagnostic Shuffler (Card 1)
    const shufflerCards = Array.from(document.querySelectorAll('.shuffler-card'));
    let currentTopIndex = shufflerCards.length - 1;

    // Reset styles utility
    const applyShufflerPositions = () => {
        shufflerCards.forEach((card, i) => {
           // We essentially want index 2 to be bottom-most layer, index 0 to be front
           // With 3 cards: Front: z:30, bottom:0, scale:1
           // Middle: z:20, bottom:16px, scale: 0.95
           // Back: z:10, bottom:32px, scale: 0.90
           
           // Based on array order, card 0 is front initially
           if (i === 0) {
               card.style.zIndex = "30";
               card.style.bottom = "0px";
               card.style.transform = "scale(1)";
               card.style.opacity = "1";
           } else if (i === 1) {
               card.style.zIndex = "20";
               card.style.bottom = "16px";
               card.style.transform = "scale(0.95)";
               card.style.opacity = "0.9";
           } else {
               card.style.zIndex = "10";
               card.style.bottom = "32px";
               card.style.transform = "scale(0.90)";
               card.style.opacity = "0.8";
           }
        });
    };

    applyShufflerPositions();

    setInterval(() => {
        // Move first item to back
        const frontCard = shufflerCards.shift(); // remove from front (index 0)
        shufflerCards.push(frontCard); // add to back (index 2)
        
        // Temporarily animate 'frontCard' moving out then back in
        frontCard.style.zIndex = "40"; // Keep on top during exit
        frontCard.style.transform = "translateY(-40px) scale(1)";
        frontCard.style.opacity = "0";

        setTimeout(() => {
            applyShufflerPositions();
        }, 150);
        
    }, 3000);


    // 5. Telemetry Typewriter (Card 2)
    const typewriterElement = document.getElementById("typewriter-text");
    const messages = [
        "INITIALIZING MAKER NETWORK...",
        "SCANNING REGION: BLACK DIAMOND [OK]",
        "SCANNING REGION: ENUMCLAW [OK]",
        "ESTABLISHING CONNECTIONS...",
        "SKILL SHARE: WOODWORKING. MATT P.",
        "MENTORSHIP GATHERING SCHEDULED.",
        "> WAITING FOR INPUT_"
    ];
    let msgIndex = 0;
    let charIndex = 0;
    
    function type() {
        if (!typewriterElement) return;
        
        const currentMessage = messages[msgIndex];
        
        if (charIndex < currentMessage.length) {
            typewriterElement.textContent += currentMessage.charAt(charIndex);
            charIndex++;
            setTimeout(type, 30 + Math.random() * 30); // Random typing speed
        } else {
            // Wait then next message
            setTimeout(() => {
                typewriterElement.innerHTML += "<br>";
                charIndex = 0;
                msgIndex++;
                if (msgIndex >= messages.length) {
                    msgIndex = 0;
                    typewriterElement.textContent = "";
                }
                type();
            }, 1500);
        }
    }
    
    // Start typing if element is in view (simple intersection observer)
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                setTimeout(type, 500);
                observer.unobserve(entry.target);
            }
        });
    });
    if(typewriterElement) {
        observer.observe(typewriterElement);
    }


    // 6. Cursor Protocol Scheduler (Card 3)
    const calGrid = document.getElementById("calendar-grid");
    const todayNum = new Date().getDate();
    
    if (calGrid) {
        // Generate grid
        for(let i=1; i<=28; i++) {
            const ds = document.createElement("div");
            ds.className = `h-8 rounded flex items-center justify-center font-mono text-xs cursor-pointer border ${i === 14 ? 'border-plasma text-plasma font-bold' : 'border-void/5 text-graphite/80'} transition-colors`;
            ds.textContent = i;
            if (i === 14) ds.id = "target-date";
            calGrid.appendChild(ds);
        }

        // Animate cursor
        const animateCursor = () => {
            const cursor = document.getElementById("animated-cursor");
            const targetDate = document.getElementById("target-date");
            const saveBtn = document.getElementById("save-btn");
            
            if(!cursor || !targetDate || !saveBtn) return;
            
            const gRect = document.querySelector(".feature-card:nth-child(3)").getBoundingClientRect();
            
            const tRect = targetDate.getBoundingClientRect();
            const sRect = saveBtn.getBoundingClientRect();
            
            // Initial position (outside)
            const tl = gsap.timeline({ repeat: -1, repeatDelay: 2 });
            
            tl.set(cursor, { opacity: 0, x: -20, y: -20 })
              .to(cursor, { opacity: 1, duration: 0.2 })
              .to(cursor, {
                  x: tRect.left - gRect.left + 5,
                  y: tRect.top - gRect.top + 5,
                  duration: 1.5,
                  ease: "power2.inOut"
              })
              .to(cursor, { scale: 0.8, duration: 0.1, yoyo: true, repeat: 1 }) // click
              .to(targetDate, { backgroundColor: 'rgb(123 97 255 / 0.1)', duration: 0.3 }, "-=0.1") // Highlight target
              .to(cursor, {
                  x: sRect.left - gRect.left + sRect.width/2 - 10,
                  y: sRect.top - gRect.top + sRect.height/2 - 10,
                  duration: 1,
                  ease: "power2.inOut",
                  delay: 0.3
              })
              .to(cursor, { scale: 0.8, duration: 0.1, yoyo: true, repeat: 1 }) // click save
              .to(saveBtn, { backgroundColor: '#7B61FF', color: '#F0EFF4', duration: 0.2 }, "-=0.2")
              .to(cursor, { opacity: 0, y: "+=20", duration: 0.5, delay: 0.5 })
              .to(saveBtn, { backgroundColor: 'transparent', color: '#0A0A14', duration: 0.5 }, "+=0.5")
              .to(targetDate, { backgroundColor: 'transparent', duration: 0.5 }, "-=0.5");
        }
        
        // Wait for rendering
        setTimeout(animateCursor, 1000);
    }


    // 7. Philosophy Reveal
    gsap.registerPlugin(ScrollTrigger);
    
    gsap.utils.toArray('.manifesto-line').forEach((line) => {
        gsap.fromTo(line, 
            { y: 50, opacity: 0 },
            { 
               scrollTrigger: {
                   trigger: line,
                   start: "top 85%",
                   toggleActions: "play none none reverse"
               },
               y: 0, 
               opacity: 1, 
               duration: 1.2, 
               ease: "power3.out"
            }
        );
    });

    // Philosophy Parallax
    gsap.to(".parallax-bg", {
        yPercent: 30,
        ease: "none",
        scrollTrigger: {
            trigger: ".parallax-bg",
            start: "top bottom", 
            end: "bottom top",
            scrub: true
        }
    });

    // 8. Protocol Stacking Cards
    // The CSS sticky properties handle the actual pinning.
    // We just add GSAP to fade and scale the elements as they scroll upward.
    const cards = gsap.utils.toArray('.protocol-card');
    
    cards.forEach((card, i) => {
        // Find previous cards
        const prevCards = cards.slice(0, i);
        
        if (i > 0) {
            ScrollTrigger.create({
                trigger: card,
                start: `top center`,
                end: `center center`,
                scrub: true,
                animation: gsap.to(prevCards, {
                    scale: 0.9 + (0.01 * i),
                    opacity: 0.6,
                    filter: "blur(4px)",
                    duration: 1
                })
            });
        }
    });

});