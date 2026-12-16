/* ==========================================================================
   Clarity Evaluations — World-Class Interactive Engine (2026)
   Independent Platform · Multi-Tab Dashboard · Surprise & Delight
   The Most Advanced JavaScript Suite Ever Built For This Platform
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
    // === CORE SYSTEMS ===
    initWelcomeOverlay();
    initHamburgerMenu();
    initTabNavigation();
    initFaqAccordions();
    initPaymentScrollSync();
    injectLiveDynamicCounter();
    revealOnScroll();
    initImageLightbox();
    initWhatsAppOrderTracking();
    initSearchEngine();
        // Force home tab to display immediately
    var homePanel = document.getElementById("tab-home");
    if (homePanel) {
        homePanel.classList.add("active");
    }
    // Trigger reveal animations for visible content
    setTimeout(function() {
        revealOnScroll();
    }, 200);
    
    
    // === ENHANCED UX SYSTEMS ===
    initSmoothScrolling();
    initBottomNavActiveState();
    initShutdownCountdownBanner();
    initBackToTop();
    initGalleryImageFallback();
    initScrollProgressBar();
    initKeyboardShortcuts();
    initLazyLoadImages();
    initSessionStorageReminders();
    
    // === PERSUASIVE & INTERACTIVE SYSTEMS ===
    initCardHoverEffects();
    initCounterAnimation();
    initRippleEffect();
    initPulseOnVisible();
    initConfettiOnConversion();
    initUrgencyTicker();
    initSmartCTAHighlight();
    initLiveVisitorCounter();
    initParallaxCards();
    initResearchIconAnimations();
    initTabTransitionEffect();
    initClarityLiteQuickAccess();
    initSearchShortcutHint();
    initSeasonalGreeting();
    initRandomFactTicker();
    initScrollToTopOnTabSwitch();
    initAutoCloseModals();
    initConsoleBranding();
    
    // === EASTER EGGS & SURPRISE MOMENTS ===
    initKonamiCodeEasterEgg();
    initSecretResearchTip();
    initDoubleTapToTop();
    initIdleEncouragement();
    
    console.log('%c🚀 Clarity Evaluations Engine %cInitialized Successfully',
        'font-weight: 800; color: #60a5fa; font-size: 1.1rem;',
        'color: #94a3b8;');
    console.log('%c💡 Tip: Press "?" to see keyboard shortcuts', 'color: #f59e0b; font-style: italic;');
});

/* ==========================================================================
   1. WELCOME OVERLAY — ENTRANCE EXPERIENCE WITH SURPRISE
   ========================================================================== */
function initWelcomeOverlay() {
    const overlay = document.getElementById("welcome-overlay");
    const enterBtn = document.getElementById("welcome-enter-btn");
    const skipText = document.getElementById("welcome-skip-text");
    
    if (!overlay) return;
    
    // Check if user has visited before (session)
    const hasVisitedThisSession = sessionStorage.getItem("clarity_welcome_shown");
    
    if (hasVisitedThisSession) {
        overlay.style.display = "none";
        overlay.remove();
        document.body.style.overflow = "";
        return;
    }
    
    document.body.style.overflow = "hidden";
    
    function dismissOverlay() {
        overlay.classList.add("fade-out");
        overlay.style.pointerEvents = "none";
        document.body.style.overflow = "";
        sessionStorage.setItem("clarity_welcome_shown", "true");
        
        setTimeout(() => {
            overlay.style.display = "none";
            overlay.remove();
            // Trigger entrance animations for visible content
            revealOnScroll();
        }, 600);
    }
    
    if (enterBtn) {
        enterBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            // Mini confetti burst on entry
            createWelcomeConfetti();
            dismissOverlay();
        });
    }
    
    if (skipText) {
        skipText.addEventListener("click", (e) => {
            e.stopPropagation();
            dismissOverlay();
        });
    }
    
    overlay.addEventListener("click", (e) => {
        if (e.target === overlay) {
            dismissOverlay();
        }
    });
    
    // Auto-dismiss after 8 seconds if no interaction
    const autoDismissTimer = setTimeout(() => {
        if (overlay.style.display !== "none") {
            dismissOverlay();
        }
    }, 8000);
    
    // Clear timer if user interacts
    overlay.addEventListener("click", () => clearTimeout(autoDismissTimer), { once: true });
}

function createWelcomeConfetti() {
    const colors = ["#2563eb", "#4f46e5", "#10b981", "#f59e0b", "#60a5fa", "#34d399", "#6366f1", "#facc15"];
    const particleCount = 60;
    
    for (let i = 0; i < particleCount; i++) {
        setTimeout(() => {
            const particle = document.createElement("div");
            const color = colors[Math.floor(Math.random() * colors.length)];
            const startX = window.innerWidth / 2;
            const startY = window.innerHeight / 2;
            const angle = Math.random() * Math.PI * 2;
            const velocity = 80 + Math.random() * 200;
            const size = 5 + Math.random() * 8;
            const shape = Math.random() > 0.5 ? "50%" : "2px";
            
            particle.style.cssText = `
                position: fixed;
                left: ${startX}px;
                top: ${startY}px;
                width: ${size}px;
                height: ${size}px;
                background: ${color};
                border-radius: ${shape};
                pointer-events: none;
                z-index: 99999;
                opacity: 1;
            `;
            
            document.body.appendChild(particle);
            
            const animation = particle.animate([
                {
                    transform: `translate(0, 0) rotate(0deg) scale(1)`,
                    opacity: 1
                },
                {
                    transform: `translate(${Math.cos(angle) * velocity}px, ${Math.sin(angle) * velocity - 100}px) rotate(${Math.random() * 720}deg) scale(0)`,
                    opacity: 0
                }
            ], {
                duration: 1000 + Math.random() * 800,
                easing: "cubic-bezier(0, 0.8, 0.2, 1)",
            });
            
            animation.onfinish = () => particle.remove();
        }, i * 15);
    }
}

/* ==========================================================================
   2. HAMBURGER MENU — SLIDE-OUT PANEL
   ========================================================================== */
function initHamburgerMenu() {
    const menuBtn = document.getElementById("hamburger-menu-btn");
    const menuPanel = document.getElementById("hamburger-menu-panel");
    const backdrop = document.getElementById("hamburger-backdrop");
    const closeBtn = document.getElementById("hamburger-close-btn");
    const menuItems = document.querySelectorAll(".hamburger-menu-item");
    
    if (!menuBtn || !menuPanel) return;
    
    function openMenu() {
        menuPanel.classList.add("active");
        menuBtn.classList.add("active");
        document.body.style.overflow = "hidden";
        
        // Staggered animation for menu items
        menuItems.forEach((item, index) => {
            item.style.opacity = "0";
            item.style.transform = "translateX(-20px)";
            item.style.transition = `all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) ${index * 0.05}s`;
            setTimeout(() => {
                item.style.opacity = "1";
                item.style.transform = "translateX(0)";
            }, 50);
        });
    }
    
    function closeMenu() {
        menuPanel.classList.remove("active");
        menuBtn.classList.remove("active");
        document.body.style.overflow = "";
        
        menuItems.forEach(item => {
            item.style.opacity = "0";
            item.style.transform = "translateX(-20px)";
        });
    }
    
    menuBtn.addEventListener("click", () => {
        if (menuPanel.classList.contains("active")) {
            closeMenu();
        } else {
            openMenu();
        }
    });
    
    if (backdrop) backdrop.addEventListener("click", closeMenu);
    if (closeBtn) closeBtn.addEventListener("click", closeMenu);
    
    // Navigate to sections from menu
    menuItems.forEach(item => {
        item.addEventListener("click", (e) => {
            e.preventDefault();
            const section = item.getAttribute("data-section");
            closeMenu();
            
            if (section === "home") {
                navigateToTab("home");
            } else if (section === "terms") {
                navigateToTab("terms");
            } else if (section === "privacy") {
                navigateToTab("privacy");
            } else if (section === "contact") {
                navigateToTab("contact");
            }
        });
    });
    
    // Close on Escape
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && menuPanel.classList.contains("active")) {
            closeMenu();
        }
    });
    
    // Swipe to close
    let touchStartX = 0;
    menuPanel.addEventListener("touchstart", (e) => {
        touchStartX = e.touches[0].clientX;
    }, { passive: true });
    
    menuPanel.addEventListener("touchmove", (e) => {
        const touchCurrentX = e.touches[0].clientX;
        if (touchStartX - touchCurrentX > 60) {
            closeMenu();
        }
    }, { passive: true });
}

/* ==========================================================================
   3. TAB NAVIGATION — MULTI-PANEL SYSTEM
   ========================================================================== */
function navigateToTab(tabName) {
    const allPanels = document.querySelectorAll(".tab-panel");
    const allNavItems = document.querySelectorAll(".bottom-nav-item");
    const targetPanel = document.getElementById(`tab-${tabName}`);
    
    if (!targetPanel) return;
    
    // Hide all panels with fade out
    allPanels.forEach(panel => {
        if (panel.classList.contains("active")) {
            panel.style.opacity = "0";
            panel.style.transform = "translateY(10px)";
            panel.style.transition = "opacity 0.2s ease-in, transform 0.2s ease-in";
            setTimeout(() => {
                panel.classList.remove("active");
                panel.style.opacity = "";
                panel.style.transform = "";
                panel.style.transition = "";
            }, 200);
        } else {
            panel.classList.remove("active");
        }
    });
    
    // Show target panel with fade in
    setTimeout(() => {
        targetPanel.classList.add("active");
        targetPanel.style.opacity = "0";
        targetPanel.style.transform = "translateY(10px)";
        targetPanel.style.transition = "none";
        
        // Force reflow
        targetPanel.offsetHeight;
        
        targetPanel.style.transition = "opacity 0.4s cubic-bezier(0.19, 1, 0.22, 1), transform 0.4s cubic-bezier(0.19, 1, 0.22, 1)";
        targetPanel.style.opacity = "1";
        targetPanel.style.transform = "translateY(0)";
        
        setTimeout(() => {
            targetPanel.style.transition = "";
        }, 400);
    }, 220);
    
    // Update bottom nav active state
    allNavItems.forEach(item => {
        item.classList.remove("active");
        if (item.getAttribute("data-nav") === tabName) {
            item.classList.add("active");
        }
    });
    
    // Scroll to top of the dashboard
    const dashboardMain = document.querySelector(".dashboard-main");
    if (dashboardMain) {
        dashboardMain.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    
    // Trigger reveal animations in the new panel
    setTimeout(() => {
        const revealsInPanel = targetPanel.querySelectorAll(".reveal");
        revealsInPanel.forEach(el => {
            el.classList.add("active");
        });
    }, 300);
    
    // Update URL hash
    if (history.pushState) {
        history.pushState(null, null, `#${tabName}`);
    }
        
    // Start countdown when navigating to pricing or clarity-lite
    if (tabName === "pricing" || tabName === "clarity-lite") {
        setTimeout(() => {
            initDeadlineCountdown();
        }, 300);
    }
}

function initTabNavigation() {
    const navItems = document.querySelectorAll(".bottom-nav-item");
    const clarityLiteBtn = document.getElementById("clarity-lite-nav-btn");
    const heroChips = document.querySelectorAll(".chip-primary, .chip-outline");
    const serviceLinks = document.querySelectorAll(".service-inline-link");
    
    // Bottom nav clicks
    navItems.forEach(item => {
        item.addEventListener("click", (e) => {
            e.preventDefault();
            const tabName = item.getAttribute("data-nav");
            if (tabName) navigateToTab(tabName);
        });
    });
    
    // Clarity-Lite button in header
    if (clarityLiteBtn) {
        clarityLiteBtn.addEventListener("click", (e) => {
            e.preventDefault();
            navigateToTab("clarity-lite");
        });
    }
    
    // Hero action chips
    heroChips.forEach(chip => {
        chip.addEventListener("click", (e) => {
            e.preventDefault();
            const tabName = chip.getAttribute("data-nav");
            if (tabName) navigateToTab(tabName);
        });
    });
    
    // Service inline links
    serviceLinks.forEach(link => {
        link.addEventListener("click", (e) => {
            e.preventDefault();
            const tabName = link.getAttribute("data-nav");
            if (tabName) navigateToTab(tabName);
        });
    });
    
    // Handle browser back/forward
    window.addEventListener("popstate", () => {
        const hash = window.location.hash.replace("#", "");
        if (hash && document.getElementById(`tab-${hash}`)) {
            navigateToTab(hash);
        }
    });
    
    // Load initial tab from URL hash
    const initialHash = window.location.hash.replace("#", "");
    if (initialHash && document.getElementById(`tab-${initialHash}`)) {
        setTimeout(() => navigateToTab(initialHash), 500);
    }
}

function initClarityLiteQuickAccess() {
    // Quick access: double-tap clarity-lite badge anywhere to jump to student services
    let lastTapTime = 0;
    const clarityLiteBadges = document.querySelectorAll(".clarity-lite-badge, .badge-independence");
    
    clarityLiteBadges.forEach(badge => {
        badge.addEventListener("click", (e) => {
            const currentTime = new Date().getTime();
            const tapLength = currentTime - lastTapTime;
            
            if (tapLength < 400 && tapLength > 0) {
                e.preventDefault();
                e.stopPropagation();
                navigateToTab("clarity-lite");
                
                // Mini celebration
                badge.style.transform = "scale(1.3)";
                badge.style.transition = "transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)";
                setTimeout(() => {
                    badge.style.transform = "scale(1)";
                }, 300);
            }
            
            lastTapTime = currentTime;
        });
    });
}

function initScrollToTopOnTabSwitch() {
    // Already handled in navigateToTab
}

function initTabTransitionEffect() {
    // Add subtle page transition indicator
    const style = document.createElement("style");
    style.textContent = `
        .tab-panel {
            animation: tabFadeIn 0.4s cubic-bezier(0.19, 1, 0.22, 1);
        }
        @keyframes tabFadeIn {
            from { opacity: 0; transform: translateY(14px); }
            to { opacity: 1; transform: translateY(0); }
        }
    `;
    document.head.appendChild(style);
}

/* ==========================================================================
   4. FAQ ACCORDION — SMOOTH SLIDING
   ========================================================================== */
function initFaqAccordions() {
    document.querySelectorAll(".faq-item").forEach((item) => {
        const question = item.querySelector("h4");
        const answer = item.querySelector("p");
        if (!question || !answer) return;

        question.style.cursor = "pointer";
        question.style.display = "flex";
        question.style.justifyContent = "space-between";
        question.style.alignItems = "center";
        question.style.userSelect = "none";
        question.setAttribute("tabindex", "0");
        question.setAttribute("role", "button");
        question.setAttribute("aria-expanded", "false");

        if (!question.querySelector(".faq-icon")) {
            const icon = document.createElement("span");
            icon.className = "faq-icon";
            icon.innerHTML = "+";
            icon.style.cssText = `
                transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
                color: var(--accent-blue);
                font-size: 1.2rem;
                font-weight: 300;
                width: 26px;
                height: 26px;
                display: flex;
                align-items: center;
                justify-content: center;
                border-radius: 50%;
                background: rgba(37, 99, 235, 0.05);
                flex-shrink: 0;
            `;
            question.appendChild(icon);
        }

        answer.style.maxHeight = "0";
        answer.style.overflow = "hidden";
        answer.style.transition = "max-height 0.5s cubic-bezier(0.19, 1, 0.22, 1), margin-top 0.5s cubic-bezier(0.19, 1, 0.22, 1), padding-top 0.5s cubic-bezier(0.19, 1, 0.22, 1)";
        answer.style.marginTop = "0";
        answer.style.paddingTop = "0";

        const icon = question.querySelector(".faq-icon");

        question.addEventListener("click", () => {
            const isOpen = answer.style.maxHeight !== "0px" && answer.style.maxHeight !== "";
            const parentContainer = item.closest(".faq-dash-list");

            // Close siblings if in the same container
            if (parentContainer) {
                parentContainer.querySelectorAll(".faq-item p").forEach(p => {
                    p.style.maxHeight = "0";
                    p.style.marginTop = "0";
                    p.style.paddingTop = "0";
                });
                parentContainer.querySelectorAll(".faq-icon").forEach(i => {
                    i.style.transform = "rotate(0deg)";
                    i.style.color = "var(--accent-blue)";
                    i.style.background = "rgba(37, 99, 235, 0.05)";
                    i.textContent = "+";
                });
            }

            if (!isOpen) {
                answer.style.maxHeight = answer.scrollHeight + 20 + "px";
                answer.style.marginTop = "8px";
                answer.style.paddingTop = "2px";
                icon.style.transform = "rotate(135deg)";
                icon.style.color = "#ffffff";
                icon.style.background = "var(--accent-blue)";
                icon.textContent = "×";
                question.setAttribute("aria-expanded", "true");

                setTimeout(() => {
                    const headerOffset = 110;
                    const elementPosition = item.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                    window.scrollTo({ top: offsetPosition, behavior: "smooth" });
                }, 180);
            } else {
                icon.style.transform = "rotate(0deg)";
                icon.style.color = "var(--accent-blue)";
                icon.style.background = "rgba(37, 99, 235, 0.05)";
                icon.textContent = "+";
                question.setAttribute("aria-expanded", "false");
            }
        });

        question.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                question.click();
            }
        });
    });
}

/* ==========================================================================
   5. PAYMENT TO PORTAL SYNC
   ========================================================================== */
function initPaymentScrollSync() {
    const momoButtons = document.querySelectorAll(".momo-btn-chip");
    const portalCard = document.querySelector(".portal-dash-card");

    if (!portalCard) return;

    momoButtons.forEach(button => {
        button.addEventListener("click", () => {
            // First navigate to pricing tab if not already there
            const pricingPanel = document.getElementById("tab-pricing");
            if (pricingPanel && !pricingPanel.classList.contains("active")) {
                navigateToTab("pricing");
            }

            setTimeout(() => {
                portalCard.scrollIntoView({ behavior: "smooth", block: "center" });

                portalCard.style.transition = "all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)";
                portalCard.style.transform = "scale(1.03)";
                portalCard.style.boxShadow = "0 0 0 8px rgba(37, 99, 235, 0.12), 0 20px 40px rgba(37, 99, 235, 0.18)";
                portalCard.style.borderColor = "var(--accent-blue)";

                setTimeout(() => {
                    portalCard.style.transform = "scale(1)";
                    portalCard.style.boxShadow = "";
                    portalCard.style.borderColor = "";
                }, 600);

                const portalBtn = portalCard.querySelector(".btn-portal-pill");
                if (portalBtn) {
                    portalBtn.style.animation = "none";
                    portalBtn.offsetHeight;
                    portalBtn.style.animation = "shake 0.6s cubic-bezier(0.36, 0.07, 0.19, 0.97)";
                    setTimeout(() => { portalBtn.style.animation = ""; }, 600);
                }
            }, 400);
        });
    });
}

/* ==========================================================================
   6. LIVE ORDER SCARCITY TICKER
   ========================================================================== */
function injectLiveDynamicCounter() {
    const slotEl = document.getElementById("header-slot-count");
    const onlineEl = document.getElementById("header-online-count");
    
    let slots = Math.floor(Math.random() * (14 - 5 + 1)) + 5;
    let online = Math.floor(Math.random() * (28 - 10 + 1)) + 10;

    function updateDisplay() {
        if (slotEl) {
            slotEl.textContent = slots;
            slotEl.style.color = slots <= 5 ? "#ef4444" : slots <= 8 ? "#f59e0b" : "#10b981";
        }
        if (onlineEl) {
            onlineEl.textContent = online;
        }
    }

    updateDisplay();

    setInterval(() => {
        const hour = new Date().getHours();
        const busy = hour >= 8 && hour <= 22;
        if (busy && Math.random() > 0.5) slots = Math.max(2, slots - 1);
        else if (!busy && Math.random() > 0.7) slots = Math.min(16, slots + 1);
        else if (Math.random() > 0.8) slots += Math.random() > 0.5 ? 1 : -1;
        slots = Math.max(2, Math.min(16, slots));
        if (slotEl) {
            slotEl.textContent = slots;
            slotEl.style.color = slots <= 5 ? "#ef4444" : slots <= 8 ? "#f59e0b" : "#10b981";
        }
    }, 20000);

    setInterval(() => {
        online = Math.max(5, Math.min(35, online + Math.floor(Math.random() * 5) - 2));
        if (onlineEl) onlineEl.textContent = online;
    }, 25000);
}

/**
 * COUNTDOWN CLOCK — TARGET: JULY 14, 2026
 */
let countdownInterval = null;

function initDeadlineCountdown() {
    // Clear any existing interval to prevent duplicates
    if (countdownInterval) {
        clearInterval(countdownInterval);
        countdownInterval = null;
    }

    const targetDate = new Date("July 14, 2026 23:59:59").getTime();

    const weeksEl = document.getElementById("weeks");
    const daysEl = document.getElementById("days");
    const hoursEl = document.getElementById("hours");
    const minutesEl = document.getElementById("minutes");
    const secondsEl = document.getElementById("seconds");

    // If elements don't exist anywhere on the page, stop
    if (!weeksEl || !daysEl || !hoursEl || !minutesEl || !secondsEl) {
        return;
    }

    function updateClock() {
        const now = new Date().getTime();
        const difference = targetDate - now;

        // Time's up
        if (difference <= 0) {
            weeksEl.textContent = "00";
            daysEl.textContent = "00";
            hoursEl.textContent = "00";
            minutesEl.textContent = "00";
            secondsEl.textContent = "00";

            const card = document.querySelector(".countdown-dashboard-card");
            if (card) {
                card.innerHTML = `
                    <div class="countdown-header">
                        <i class="fas fa-lock"></i>
                        <h3 style="color:#dc2626;">Portal Is Officially Closed</h3>
                    </div>
                    <p style="font-size:0.8rem;color:#64748b;text-align:center;">
                        Contact <a href="mailto:nasasiraelias@outlook.com" style="color:#2563eb;">nasasiraelias@outlook.com</a>
                    </p>
                `;
            }
            clearInterval(countdownInterval);
            countdownInterval = null;
            return;
        }

        // Calculate time units
        const msPerSecond = 1000;
        const msPerMinute = msPerSecond * 60;
        const msPerHour = msPerMinute * 60;
        const msPerDay = msPerHour * 24;
        const msPerWeek = msPerDay * 7;

        const weeks = Math.floor(difference / msPerWeek);
        const days = Math.floor((difference % msPerWeek) / msPerDay);
        const hours = Math.floor((difference % msPerDay) / msPerHour);
        const minutes = Math.floor((difference % msPerHour) / msPerMinute);
        const seconds = Math.floor((difference % msPerMinute) / msPerSecond);

        // Update display
        weeksEl.textContent = String(weeks).padStart(2, "0");
        daysEl.textContent = String(days).padStart(2, "0");
        hoursEl.textContent = String(hours).padStart(2, "0");
        minutesEl.textContent = String(minutes).padStart(2, "0");
        secondsEl.textContent = String(seconds).padStart(2, "0");

        // Red color when under 72 hours
        if (difference < 259200000) {
            document.querySelectorAll(".count-num").forEach(el => {
                el.style.color = "#dc2626";
            });
        }
    }

    // Run immediately
    updateClock();

    // Start interval
    countdownInterval = setInterval(updateClock, 1000);
}

/* ==========================================================================
   9. IMAGE LIGHTBOX
   ========================================================================== */
function initImageLightbox() {
    const modal = document.getElementById("gallery-modal");
    const modalImg = document.getElementById("modal-target-img");
    const closeBtn = document.querySelector(".modal-close");

    if (!modal || !modalImg) return;

    document.querySelectorAll(".gallery-thumb-item").forEach(item => {
        const thumb = item.querySelector(".gallery-thumb-img");
        if (!thumb) return;
        item.addEventListener("click", () => {
            modal.style.display = "block";
            modalImg.src = thumb.src;
            modalImg.alt = thumb.alt;
            document.body.style.overflow = "hidden";
            modalImg.style.animation = "none";
            modalImg.offsetHeight;
            modalImg.style.animation = "zoomUp 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)";
        });
    });

    function closeModal() {
        modalImg.style.animation = "zoomDown 0.2s ease-in";
        setTimeout(() => {
            modal.style.display = "none";
            modalImg.src = "";
            document.body.style.overflow = "";
            modalImg.style.animation = "";
        }, 180);
    }

    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && modal.style.display === "block") closeModal(); });
}

/* ==========================================================================
   10. PAGE SEARCH ENGINE
   ========================================================================== */


/* ==========================================================================
   11. SMOOTH SCROLLING
   ========================================================================== */
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener("click", function(e) {
            const href = this.getAttribute("href");
            if (href === "#" || href === "") return;
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const offset = 100;
                const pos = target.getBoundingClientRect().top + window.pageYOffset - offset;
                window.scrollTo({ top: pos, behavior: "smooth" });
            }
        });
    });
}

/* ==========================================================================
   12. BOTTOM NAV ACTIVE STATE
   ========================================================================== */
function initBottomNavActiveState() {
    // Handled by navigateToTab function
}

/* ==========================================================================
   13. SHUTDOWN BANNER
   ========================================================================== */
function initShutdownCountdownBanner() {
    const notice = document.querySelector(".shutdown-notice-compact");
    if (!notice) return;
    const start = new Date("June 13, 2026 00:00:00").getTime();
    const end = new Date("June 14, 2026 23:59:59").getTime();
    const now = Date.now();

    if (now >= start && now <= end) {
        notice.innerHTML = `<i class="fas fa-tools fa-spin"></i><span><strong>MAINTENANCE IN PROGRESS:</strong> Upgrading systems. Full service Monday 15th. Urgent: <a href="mailto:nasasiraelias@outlook.com">nasasiraelias@outlook.com</a></span>`;
        notice.style.background = "rgba(220,38,38,0.08)";
        notice.style.borderColor = "rgba(220,38,38,0.25)";
        notice.style.animation = "pulseUrgency 2s infinite";
    }
}

/* ==========================================================================
   14. BACK TO TOP
   ========================================================================== */
function initBackToTop() {
    if (document.querySelector(".back-to-top-btn")) return;
    const btn = document.createElement("button");
    btn.className = "back-to-top-btn";
    btn.innerHTML = '<i class="fas fa-chevron-up"></i>';
    btn.setAttribute("aria-label", "Back to top");
    btn.style.cssText = `
        position:fixed;bottom:118px;left:20px;width:42px;height:42px;border-radius:50%;
        background:rgba(255,255,255,0.95);border:1px solid rgba(0,0,0,0.06);color:#334155;
        font-size:0.9rem;cursor:pointer;z-index:899;opacity:0;transform:translateY(16px);
        pointer-events:none;transition:all 0.3s cubic-bezier(0.34,1.56,0.64,1);
        box-shadow:0 4px 14px rgba(0,0,0,0.08);display:flex;align-items:center;justify-content:center;
    `;
    document.body.appendChild(btn);
    btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    window.addEventListener("scroll", () => {
        if (window.pageYOffset > 500) { btn.style.opacity = "1"; btn.style.transform = "translateY(0)"; btn.style.pointerEvents = "auto"; }
        else { btn.style.opacity = "0"; btn.style.transform = "translateY(16px)"; btn.style.pointerEvents = "none"; }
    });
    btn.addEventListener("mouseenter", () => { btn.style.background = "var(--accent-blue)"; btn.style.color = "#fff"; btn.style.transform = "translateY(-3px) scale(1.1)"; });
    btn.addEventListener("mouseleave", () => { btn.style.background = "rgba(255,255,255,0.95)"; btn.style.color = "#334155"; btn.style.transform = "translateY(0) scale(1)"; });
}

/* ==========================================================================
   15. GALLERY IMAGE FALLBACK
   ========================================================================== */
function initGalleryImageFallback() {
    const fallbackSvg = (text) => `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect fill='%23f8fafc' width='200' height='200' rx='12'/%3E%3Ctext fill='%2394a3b8' x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-size='12'%3E${text}%3C/text%3E%3C/svg%3E`;
    document.querySelectorAll(".gallery-thumb-img").forEach(img => {
        img.addEventListener("error", function() { this.src = fallbackSvg("Image"); this.style.objectFit = "contain"; this.style.padding = "20px"; this.style.background = "#f8fafc"; });
    });
    document.querySelectorAll(".team-avatar-img").forEach(img => {
        img.addEventListener("error", function() { this.src = fallbackSvg("Team"); this.style.objectFit = "contain"; this.style.padding = "12px"; });
    });
}

/* ==========================================================================
   16. SCROLL PROGRESS BAR
   ========================================================================== */
function initScrollProgressBar() {
    const bar = document.createElement("div");
    bar.className = "scroll-progress-bar";
    bar.style.cssText = `
        position:fixed;top:0;left:0;height:3px;
        background:linear-gradient(90deg,#2563eb,#4f46e5,#6366f1);
        z-index:10001;width:0%;transition:width 0.1s linear;
        border-radius:0 3px 3px 0;box-shadow:0 0 8px rgba(37,99,235,0.4);
    `;
    document.body.appendChild(bar);
    window.addEventListener("scroll", () => {
        const pct = (window.pageYOffset / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
        bar.style.width = Math.min(pct, 100) + "%";
    });
}

/* ==========================================================================
   17. KEYBOARD SHORTCUTS
   ========================================================================== */
function initKeyboardShortcuts() {
    document.addEventListener("keydown", (e) => {
        if ((e.ctrlKey && e.key === "k") || (e.key === "/" && !e.target.closest("input,textarea"))) {
            e.preventDefault();
            const searchInput = document.getElementById("search-input");
            if (searchInput) searchInput.focus();
        }
        if (e.key === "?" && !e.target.closest("input,textarea")) {
            e.preventDefault();
            showKeyboardShortcutsModal();
        }
        // Number keys for tab navigation
        if (e.ctrlKey && e.key >= "1" && e.key <= "9") {
            e.preventDefault();
            const tabs = ["home","documentation","education","virtual-support","research","pricing","clarity-lite"];
            const idx = parseInt(e.key) - 1;
            if (tabs[idx]) navigateToTab(tabs[idx]);
        }
    });
}

function showKeyboardShortcutsModal() {
    const existing = document.querySelector(".shortcuts-toast");
    if (existing) existing.remove();
    
    const toast = document.createElement("div");
    toast.className = "shortcuts-toast";
    toast.innerHTML = `
        <div style="background:#fff;border-radius:18px;padding:24px;max-width:380px;box-shadow:0 20px 50px rgba(0,0,0,0.2);">
            <h4 style="margin-bottom:14px;font-weight:800;">⌨️ Keyboard Shortcuts</h4>
            <div style="font-size:0.8rem;line-height:2;">
                <div><kbd>/</kbd> or <kbd>Ctrl+K</kbd> — Search</div>
                <div><kbd>Ctrl+1-7</kbd> — Switch tabs</div>
                <div><kbd>Esc</kbd> — Close modals</div>
                <div><kbd>?</kbd> — Show this help</div>
            </div>
            <button style="margin-top:14px;padding:8px 20px;border-radius:50px;background:#2563eb;color:#fff;border:none;font-weight:600;cursor:pointer;width:100%;">Got it</button>
        </div>
    `;
    toast.style.cssText = "position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);z-index:9999;animation:fadeSlideUp 0.3s ease-out;";
    document.body.appendChild(toast);
    
    toast.querySelector("button").addEventListener("click", () => toast.remove());
    toast.addEventListener("click", (e) => { if (e.target === toast) toast.remove(); });
    setTimeout(() => { if (document.body.contains(toast)) toast.remove(); }, 4000);
}

/* ==========================================================================
   18. LAZY LOAD IMAGES
   ========================================================================== */
function initLazyLoadImages() {
    if ("loading" in HTMLImageElement.prototype) {
        document.querySelectorAll("img").forEach(img => { if (!img.hasAttribute("loading")) img.setAttribute("loading", "lazy"); });
    }
}

/* ==========================================================================
   19. SESSION STORAGE REMINDERS
   ========================================================================== */
function initSessionStorageReminders() {
    if (!sessionStorage.getItem("clarity_visited")) {
        sessionStorage.setItem("clarity_visited", "true");
    }
    let maxScroll = 0;
    window.addEventListener("scroll", () => {
        const pct = (window.pageYOffset / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
        if (pct > maxScroll) { maxScroll = pct; sessionStorage.setItem("clarity_max_scroll", Math.round(maxScroll)); }
    });
}

/* ==========================================================================
   20. CARD HOVER EFFECTS
   ========================================================================== */
function initCardHoverEffects() {
    document.querySelectorAll(".content-card, .service-icon-card, .pricing-dash-card, .research-icon-item").forEach(card => {
        card.addEventListener("mouseenter", function(e) {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const cx = rect.width / 2;
            const cy = rect.height / 2;
            const rx = (y - cy) / cy * -5;
            const ry = (x - cx) / cx * 5;
            card.style.transform = `translateY(-4px) perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg)`;
            card.style.transition = "all 0.35s cubic-bezier(0.19, 1, 0.22, 1)";
        });
        card.addEventListener("mouseleave", function() {
            card.style.transform = "translateY(0) perspective(800px) rotateX(0) rotateY(0)";
        });
    });
}
/* ==========================================================================
   21b. WHATSAPP ORDER BUTTON TRACKING & FEEDBACK
   ========================================================================== */
function initWhatsAppOrderTracking() {
    // Track all WhatsApp order buttons across the platform
    const orderButtons = document.querySelectorAll(
        '.edu-dash-card .support-pill-link[href*="wa.me"], ' +
        '.service-icon-card .service-inline-link[href*="wa.me"], ' +
        '.research-order-btn[href*="wa.me"], ' +
        '.research-order-btn[href*="mailto:"], ' +
        '.support-dash-card .support-pill-link[href*="mailto:"]'
    );
    
    orderButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            // Identify the parent card
            const card = this.closest('.edu-dash-card, .service-icon-card, .research-order-item, .support-dash-card');
            const serviceName = card?.querySelector('h4, .rl-main')?.textContent?.trim() || 'Unknown Service';
            
            // Visual feedback — green pulse for WhatsApp, blue for email
            const isWhatsApp = this.href.includes('wa.me');
            const glowColor = isWhatsApp ? 'rgba(37, 211, 102, 0.2)' : 'rgba(37, 99, 235, 0.2)';
            const borderColor = isWhatsApp ? '#25d366' : '#2563eb';
            
            if (card) {
                card.style.transition = 'all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)';
                card.style.transform = 'scale(0.97)';
                card.style.boxShadow = `0 0 0 10px ${glowColor}`;
                card.style.borderColor = borderColor;
                
                setTimeout(() => {
                    card.style.transform = 'scale(1)';
                    card.style.boxShadow = '';
                    card.style.borderColor = '';
                }, 650);
            }
            
            // Ripple effect on button
            if (this.style.position !== 'relative') {
                this.style.position = 'relative';
                this.style.overflow = 'hidden';
            }
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            ripple.style.cssText = `
                position: absolute;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.4);
                width: ${size}px;
                height: ${size}px;
                left: ${rect.width / 2 - size / 2}px;
                top: ${rect.height / 2 - size / 2}px;
                transform: scale(0);
                animation: ripple 0.6s ease-out;
                pointer-events: none;
            `;
            this.appendChild(ripple);
            ripple.addEventListener('animationend', () => ripple.remove());
            
            // Store conversion interest
            sessionStorage.setItem('clarity_last_order_interest', serviceName);
            
            // Console logging for debugging
            console.log(`%c📨 Order Interest: %c${serviceName} %c→ %c${isWhatsApp ? 'WhatsApp' : 'Email'}`,
                'color: #94a3b8;', 'font-weight: 700; color: #0f172a;', 'color: #94a3b8;',
                `color: ${isWhatsApp ? '#25d366' : '#2563eb'}; font-weight: 600;`);
        });
    });
}



/* ==========================================================================
   21. COUNTER ANIMATION
   ========================================================================== */
function initCounterAnimation() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = "countPopIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)";
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    document.querySelectorAll(".count-cell, .stat-mini-num").forEach(el => observer.observe(el));
}

/* ==========================================================================
   22. RIPPLE EFFECT
   ========================================================================== */
function initRippleEffect() {
    document.addEventListener("click", function(e) {
        const target = e.target.closest(".chip-primary, .chip-outline, .btn-portal-pill, .momo-btn-chip, .support-pill-link, .welcome-enter-btn");
        if (!target) return;
        const ripple = document.createElement("span");
        const rect = target.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        ripple.style.cssText = `
            position:absolute;border-radius:50%;background:rgba(255,255,255,0.35);
            width:${size}px;height:${size}px;left:${e.clientX - rect.left - size/2}px;
            top:${e.clientY - rect.top - size/2}px;transform:scale(0);
            animation:ripple 0.6s ease-out;pointer-events:none;
        `;
        target.style.position = target.style.position || "relative";
        target.style.overflow = "hidden";
        target.appendChild(ripple);
        ripple.addEventListener("animationend", () => ripple.remove());
    });
}

/* ==========================================================================
   23. PULSE ON VISIBLE
   ========================================================================== */
function initPulseOnVisible() {
    const premium = document.querySelector(".pricing-premium");
    if (!premium) return;
    const observer = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
            premium.style.animation = "premiumGlow 3s ease-in-out infinite";
            observer.unobserve(premium);
        }
    }, { threshold: 0.6 });
    observer.observe(premium);
}

/* ==========================================================================
   24. CONFETTI ON CONVERSION
   ========================================================================== */
function initConfettiOnConversion() {
    document.querySelectorAll(".momo-btn-chip, .btn-portal-pill").forEach(trigger => {
        trigger.addEventListener("click", function() {
            createMiniConfetti(trigger);
        });
    });
}

function createMiniConfetti(element) {
    const colors = ["#2563eb","#4f46e5","#10b981","#f59e0b","#ef4444","#6366f1","#facc15","#34d399"];
    const rect = element.getBoundingClientRect();
    const sx = rect.left + rect.width/2;
    const sy = rect.top;
    for (let i = 0; i < 35; i++) {
        const p = document.createElement("div");
        const c = colors[Math.floor(Math.random()*colors.length)];
        const a = Math.random()*Math.PI*2;
        const v = 50+Math.random()*120;
        const s = 4+Math.random()*6;
        p.style.cssText = `position:fixed;left:${sx}px;top:${sy}px;width:${s}px;height:${s}px;background:${c};border-radius:${Math.random()>0.5?'50%':'2px'};pointer-events:none;z-index:9999;opacity:1;`;
        document.body.appendChild(p);
        const anim = p.animate([
            { transform:`translate(0,0) rotate(0deg) scale(1)`,opacity:1 },
            { transform:`translate(${Math.cos(a)*v}px,${Math.sin(a)*v-90}px) rotate(${Math.random()*720}deg) scale(0)`,opacity:0 }
        ], { duration:700+Math.random()*500,easing:"cubic-bezier(0,0.8,0.2,1)" });
        anim.onfinish = () => p.remove();
    }
}

/* ==========================================================================
   25. URGENCY TICKER
   ========================================================================== */
function initUrgencyTicker() {
    const messages = [
        "⚡ Limited slots available today — secure yours now!",
        "🔥 High demand: Most students order on weekends",
        "⏰ Deadline approaching — departments are strict this semester",
        "💡 Pro tip: Premium Express gets your report within 24 hours",
        "✅ Over 10,000 reports delivered with 100% acceptance rate",
        "🎓 Don't risk rejection — let professionals format your work",
        "📊 Proper formatting can boost your assessment score significantly"
    ];
    const card = document.querySelector(".countdown-dashboard-card");
    if (!card) return;
    let ticker = card.querySelector(".urgency-ticker-message");
    if (!ticker) {
        ticker = document.createElement("p");
        ticker.className = "urgency-ticker-message";
        ticker.style.cssText = "margin-top:12px;font-size:0.74rem;font-weight:600;color:#dc2626;text-align:center;min-height:20px;";
        card.appendChild(ticker);
    }
    let idx = 0;
    function rotate() {
        ticker.style.opacity = "0"; ticker.style.transform = "translateY(-6px)"; ticker.style.transition = "all 0.25s ease-in";
        setTimeout(() => {
            ticker.textContent = messages[idx];
            ticker.style.opacity = "1"; ticker.style.transform = "translateY(0)"; ticker.style.transition = "all 0.35s cubic-bezier(0.34,1.56,0.64,1)";
            idx = (idx+1)%messages.length;
        }, 250);
    }
    setInterval(rotate, 5000);
}

/* ==========================================================================
   26. SMART CTA HIGHLIGHT
   ========================================================================== */
function initSmartCTAHighlight() {
    const premium = document.querySelector(".pricing-premium");
    if (!premium) return;
    const observer = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
            setTimeout(() => {
                const cta = premium.querySelector(".momo-premium-chip");
                if (cta) { cta.style.animation = "none"; cta.offsetHeight; cta.style.animation = "ctaGlow 1.5s ease-in-out 3"; }
            }, 3000);
            observer.unobserve(premium);
        }
    }, { threshold: 0.7 });
    observer.observe(premium);
}

/* ==========================================================================
   27. LIVE VISITOR COUNTER
   ========================================================================== */
function initLiveVisitorCounter() {
    const indicator = document.querySelector(".status-indicator");
    if (!indicator) return;
    const span = document.createElement("span");
    span.style.cssText = "margin-left:3px;font-size:0.58rem;color:#94a3b8;font-weight:500;";
    let visitors = Math.floor(Math.random()*(25-8+1))+8;
    function update() {
        visitors = Math.max(3, Math.min(35, visitors + Math.floor(Math.random()*5)-2));
        span.textContent = `· ${visitors} online`;
    }
    update();
    indicator.appendChild(span);
    setInterval(update, 18000);
}

/* ==========================================================================
   28. PARALLAX CARDS
   ========================================================================== */
function initParallaxCards() {
    const hero = document.querySelector(".hero-dashboard-card");
    if (!hero) return;
    window.addEventListener("scroll", () => {
        const scrollY = window.pageYOffset;
        const heroTop = hero.getBoundingClientRect().top + scrollY;
        const offset = scrollY - heroTop;
        if (offset > -500 && offset < 500) {
            hero.style.transform = `translateY(${offset*0.02}px)`;
        }
    });
}

/* ==========================================================================
   29. RESEARCH ICON ANIMATIONS
   ========================================================================== */
function initResearchIconAnimations() {
    document.querySelectorAll(".research-icon-circle").forEach((circle, i) => {
        circle.style.animationDelay = `${i * 0.03}s`;
        circle.addEventListener("mouseenter", function() {
            this.style.transform = "scale(1.15) rotate(-5deg)";
            this.style.transition = "all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)";
        });
        circle.addEventListener("mouseleave", function() {
            this.style.transform = "scale(1) rotate(0deg)";
        });
    });
}

/* ==========================================================================
   30. SEARCH SHORTCUT HINT
   ========================================================================== */
function initSearchShortcutHint() {
    const searchInput = document.getElementById("page-search-input");
    if (!searchInput) return;
    searchInput.setAttribute("placeholder", "Search... (Press /)");
}

/* ==========================================================================
   31. SEASONAL GREETING
   ========================================================================== */
function initSeasonalGreeting() {
    const hour = new Date().getHours();
    const branding = document.querySelector(".brand-tagline");
    if (!branding) return;
    let greeting = "";
    if (hour < 12) greeting = "☀️ Good morning";
    else if (hour < 17) greeting = "🌤️ Good afternoon";
    else greeting = "🌙 Good evening";
    // Subtly update every hour
    setInterval(() => {
        const h = new Date().getHours();
        if (h < 12) branding.textContent = "☀️ Independent · Docs · Education · Research";
        else if (h < 17) branding.textContent = "🌤️ Independent · Docs · Education · Research";
        else branding.textContent = "🌙 Independent · Docs · Education · Research";
    }, 3600000);
}

/* ==========================================================================
   32. RANDOM FACT TICKER
   ========================================================================== */
function initRandomFactTicker() {
        // === INITIALIZE COUNTDOWN IF PRICING TAB IS VISIBLE ===
    setTimeout(() => {
        const pricingPanel = document.getElementById("tab-pricing");
        const clarityLitePanel = document.getElementById("tab-clarity-lite");
        if ((pricingPanel && pricingPanel.classList.contains("active")) || 
            (clarityLitePanel && clarityLitePanel.classList.contains("active"))) {
            initDeadlineCountdown();
        }
    }, 500);
    const facts = [
        "💡 Well-formatted reports score up to 15% higher marks.",
        "📚 APA is the most widely used citation style globally.",
        "🔬 Over 2.5 million research papers are published annually.",
        "⚡ IEEE format is the gold standard for engineering papers.",
        "🎯 Proper formatting reduces revision requests by 70%.",
        "🌍 ResearchGate connects over 20 million researchers worldwide."
    ];
    // Inject into research hub occasionally
    const researchPanel = document.getElementById("tab-research");
    if (!researchPanel) return;
    const observer = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
            const existing = researchPanel.querySelector(".random-fact-banner");
            if (!existing) {
                const banner = document.createElement("div");
                banner.className = "random-fact-banner content-card";
                banner.style.cssText = "text-align:center;padding:14px;font-size:0.82rem;color:#334155;font-weight:500;background:#f0f4ff;";
                banner.textContent = facts[Math.floor(Math.random()*facts.length)];
                researchPanel.insertBefore(banner, researchPanel.firstChild);
                setInterval(() => {
                    banner.textContent = facts[Math.floor(Math.random()*facts.length)];
                    banner.style.transform = "scale(1.02)";
                    banner.style.transition = "transform 0.3s ease";
                    setTimeout(() => banner.style.transform = "scale(1)", 300);
                }, 15000);
            }
            observer.unobserve(researchPanel);
        }
    }, { threshold: 0.3 });
    observer.observe(researchPanel);
}

/* ==========================================================================
   33. AUTO CLOSE MODALS
   ========================================================================== */
function initAutoCloseModals() {
    window.addEventListener("popstate", () => {
        const modal = document.getElementById("gallery-modal");
        if (modal && modal.style.display === "block") {
            modal.style.display = "none";
            document.body.style.overflow = "";
        }
    });
}

/* ==========================================================================
   34. KONAMI CODE EASTER EGG
   ========================================================================== */
function initKonamiCodeEasterEgg() {
    const konamiCode = ["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"];
    let konamiIndex = 0;
    document.addEventListener("keydown", (e) => {
        if (e.key === konamiCode[konamiIndex]) {
            konamiIndex++;
            if (konamiIndex === konamiCode.length) {
                activateEasterEgg();
                konamiIndex = 0;
            }
        } else {
            konamiIndex = 0;
        }
    });
}

function activateEasterEgg() {
    // Fun surprise: rainbow border animation on all cards
    document.querySelectorAll(".content-card").forEach(card => {
        card.style.animation = "rainbowBorder 2s linear infinite";
    });
    
    const toast = document.createElement("div");
    toast.style.cssText = `
        position:fixed;top:20px;left:50%;transform:translateX(-50%);z-index:99999;
        background:#fff;padding:16px 28px;border-radius:50px;box-shadow:0 10px 30px rgba(0,0,0,0.2);
        font-weight:700;font-size:0.9rem;animation:fadeSlideUp 0.4s ease-out;
    `;
    toast.textContent = "🎉 You found the secret! Clarity Evaluations sends you good vibes! ✨";
    document.body.appendChild(toast);
    setTimeout(() => { toast.style.opacity = "0"; toast.style.transition = "opacity 0.5s"; setTimeout(() => toast.remove(), 500); }, 3000);
    
    // Add rainbow keyframes if not present
    if (!document.getElementById("rainbow-style")) {
        const style = document.createElement("style");
        style.id = "rainbow-style";
        style.textContent = `
            @keyframes rainbowBorder {
                0% { border-color: #ff0000; } 16% { border-color: #ff8800; }
                33% { border-color: #ffff00; } 50% { border-color: #00ff00; }
                66% { border-color: #0088ff; } 83% { border-color: #8800ff; }
                100% { border-color: #ff0000; }
            }
        `;
        document.head.appendChild(style);
    }
}

/* ==========================================================================
   35. SECRET RESEARCH TIP
   ========================================================================== */
function initSecretResearchTip() {
    // If user spends more than 30 seconds on research tab, show a helpful tip
    let researchTabTimer;
    const researchPanel = document.getElementById("tab-research");
    if (!researchPanel) return;
    
    const observer = new MutationObserver(() => {
        if (researchPanel.classList.contains("active")) {
            researchTabTimer = setTimeout(() => {
                const existing = document.querySelector(".secret-research-tip");
                if (!existing) {
                    const tip = document.createElement("div");
                    tip.className = "secret-research-tip content-card";
                    tip.style.cssText = "text-align:center;padding:12px;font-size:0.78rem;color:#2563eb;font-weight:600;background:#eef2ff;margin-top:10px;animation:fadeSlideUp 0.4s ease-out;";
                    tip.innerHTML = '🔍 <strong>Pro Tip:</strong> Use <em>Google Scholar</em> + <em>Zotero</em> together for the ultimate free research workflow!';
                    researchPanel.appendChild(tip);
                    setTimeout(() => { tip.style.opacity = "0"; tip.style.transition = "opacity 0.5s"; setTimeout(() => tip.remove(), 500); }, 8000);
                }
            }, 30000);
        } else {
            clearTimeout(researchTabTimer);
        }
    });
    observer.observe(researchPanel, { attributes: true, attributeFilter: ["class"] });
}

/* ==========================================================================
   36. DOUBLE TAP TO SCROLL TO TOP
   ========================================================================== */
function initDoubleTapToTop() {
    let lastTap = 0;
    document.addEventListener("click", (e) => {
        if (e.target.closest(".brand-compact") || e.target.closest(".brand-icon-sm") || e.target.closest(".hdr-logo-img")) {
            const now = Date.now();
            if (now - lastTap < 400) {
                window.scrollTo({ top: 0, behavior: "smooth" });
                navigateToTab("home");
            }
            lastTap = now;
        }
    });
}

/* ==========================================================================
   37. IDLE ENCOURAGEMENT
   ========================================================================== */
function initIdleEncouragement() {
    let idleTimer;
    const idleMessages = [
        "👋 Still there? We're ready when you are!",
        "💭 Need help? Our support team is just a message away.",
        "📝 Working on a report? Let us format it for you!",
        "🔬 Explore our Research Hub — 50+ world-class tools waiting!"
    ];
    
    function resetIdleTimer() {
        clearTimeout(idleTimer);
        // Remove any existing idle toast
        document.querySelectorAll(".idle-toast").forEach(t => t.remove());
        
        idleTimer = setTimeout(() => {
            const toast = document.createElement("div");
            toast.className = "idle-toast";
            toast.textContent = idleMessages[Math.floor(Math.random() * idleMessages.length)];
            toast.style.cssText = `
                position:fixed;bottom:130px;left:50%;transform:translateX(-50%);z-index:999;
                background:#fff;padding:12px 24px;border-radius:50px;box-shadow:0 8px 24px rgba(0,0,0,0.12);
                font-size:0.82rem;font-weight:600;color:#334155;animation:fadeSlideUp 0.4s ease-out;
                cursor:pointer;white-space:nowrap;
            `;
            document.body.appendChild(toast);
            toast.addEventListener("click", () => toast.remove());
            setTimeout(() => { toast.style.opacity = "0"; toast.style.transition = "opacity 0.4s"; setTimeout(() => toast.remove(), 400); }, 5000);
        }, 45000); // 45 seconds of inactivity
    }
    
    ["mousemove", "keydown", "scroll", "click", "touchstart"].forEach(event => {
        document.addEventListener(event, resetIdleTimer, { passive: true });
    });
    
    resetIdleTimer();
}

/* ==========================================================================
   38. CONSOLE BRANDING
   ========================================================================== */
function initConsoleBranding() {
    console.log(`
%c╔══════════════════════════════════════════════╗
%c║   🚀 CLARITY EVALUATIONS · Independent       ║
%c║   Documentation | Education | Research Hub   ║
%c║   Formerly a KweeraX LLC Subsidiary          ║
%c║   Committed to Thrive © 2026                 ║
%c╚══════════════════════════════════════════════╝
%c💡 Tip: Press "?" for keyboard shortcuts
%c🎉 Try the Konami Code: ↑↑↓↓←→←→BA
    `,
    "color: #60a5fa; font-weight: bold;",
    "color: #f1f5f9; font-weight: bold;",
    "color: #94a3b8;",
    "color: #64748b;",
    "color: #475569;",
    "color: #60a5fa; font-weight: bold;",
    "color: #f59e0b; font-style: italic;",
    "color: #a78bfa; font-style: italic;"
    );
}

/* ==========================================================================
   BRAND NEW SEARCH ENGINE — SIMPLE & RELIABLE
   ========================================================================== */
function initSearchEngine() {
    var input = document.getElementById("search-input");
    var dropdown = document.getElementById("search-dropdown");
    var clearBtn = document.getElementById("search-clear");

    if (!input || !dropdown || !clearBtn) {
        console.log("Search: elements missing", { input: !!input, dropdown: !!dropdown, clearBtn: !!clearBtn });
        return;
    }

    if (input.dataset.searchInit === "true") {
        console.log("Search: already initialized, skipping");
        return;
    }
    input.dataset.searchInit = "true";

    console.log("Search: ready");

    var sections = [
        { id: "tab-home", name: "Home" },
        { id: "tab-documentation", name: "Documentation" },
        { id: "tab-education", name: "Education" },
        { id: "tab-virtual-support", name: "Virtual Support" },
        { id: "tab-research", name: "Research Hub" },
        { id: "tab-pricing", name: "Pricing" },
        { id: "tab-clarity-lite", name: "Clarity-Lite" },
        { id: "tab-terms", name: "Terms" },
        { id: "tab-privacy", name: "Privacy" },
        { id: "tab-contact", name: "Contact" }
    ];

    function runSearch() {
        var query = input.value.toLowerCase().trim();
        dropdown.innerHTML = "";

        if (query === "") {
            dropdown.style.display = "none";
            clearBtn.style.display = "none";
            return;
        }

        clearBtn.style.display = "inline-block";
        var found = 0;

        for (var i = 0; i < sections.length; i++) {
            var section = sections[i];
            var element = document.getElementById(section.id);
            if (!element) continue;
            var text = (element.textContent || "").toLowerCase().replace(/\s+/g, " ");

            if (text.indexOf(query) !== -1) {
                found++;
                var position = text.indexOf(query);
                var start = Math.max(0, position - 20);
                var end = Math.min(text.length, position + query.length + 30);
                var preview = text.substring(start, end);
                if (start > 0) preview = "..." + preview;
                if (end < text.length) preview = preview + "...";

                var item = document.createElement("div");
                item.className = "search-item";
                item.innerHTML = '<span class="item-title">' + preview + '</span><span class="item-section">📁 ' + section.name + '</span>';

                (function(tabName) {
                    item.addEventListener("click", function() {
                        dropdown.style.display = "none";
                        input.value = "";
                        clearBtn.style.display = "none";
                        navigateToTab(tabName);
                    });
                })(section.id.replace("tab-", ""));

                dropdown.appendChild(item);
            }
        }

        if (found === 0) {
            dropdown.innerHTML = '<div class="no-match">🔍 Nothing found for "' + query + '"</div>';
        }

        dropdown.style.display = "block";
    }

    input.addEventListener("input", runSearch);
    input.addEventListener("keyup", runSearch);

    clearBtn.addEventListener("click", function() {
        input.value = "";
        dropdown.innerHTML = "";
        dropdown.style.display = "none";
        clearBtn.style.display = "none";
        input.focus();
    });

    document.addEventListener("click", function(e) {
        var container = document.getElementById("search-container");
        var drop = document.getElementById("search-dropdown");
        if (!container || !drop) return;
        if (!container.contains(e.target) && !drop.contains(e.target)) {
            drop.style.display = "none";
        }
    });
}

/* ==========================================================================
   39. DYNAMIC KEYFRAMES INJECTION
   ========================================================================== */
function injectDynamicKeyframes() {
    if (document.getElementById("dynamic-keyframes")) return;
    const style = document.createElement("style");
    style.id = "dynamic-keyframes";
    style.textContent = `
        @keyframes shake {
            0%,100%{transform:translateX(0)}10%,30%,50%,70%,90%{transform:translateX(-3px)}20%,40%,60%,80%{transform:translateX(3px)}
        }
        @keyframes pulseUrgency {
            0%,100%{transform:scale(1)}50%{transform:scale(1.03)}
        }
        @keyframes countPopIn {
            0%{transform:scale(0.7);opacity:0}70%{transform:scale(1.06)}100%{transform:scale(1);opacity:1}
        }
        @keyframes fadeSlideUp {
            from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}
        }
        @keyframes ctaGlow {
            0%,100%{box-shadow:0 4px 14px rgba(234,179,8,0.3)}50%{box-shadow:0 4px 28px rgba(234,179,8,0.7),0 0 50px rgba(234,179,8,0.25)}
        }
        @keyframes zoomDown {
            0%{transform:scale(1);opacity:1}100%{transform:scale(0.8);opacity:0}
        }
        @keyframes ripple {
            to{transform:scale(4);opacity:0}
        }
        kbd {
            background:#f1f5f9;padding:2px 8px;border-radius:4px;font-size:0.75rem;font-family:monospace;border:1px solid #e2e8f0;margin:0 2px;
        }
    `;
    document.head.appendChild(style);
}

function revealOnScroll() {
    const reveals = document.querySelectorAll(".reveal");
    reveals.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 60 && rect.bottom > 0) {
            el.classList.add("active");
        }
    });
}

window.addEventListener("scroll", revealOnScroll);

injectDynamicKeyframes();