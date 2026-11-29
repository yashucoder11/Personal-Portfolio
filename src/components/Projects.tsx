import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Code, ExternalLink, Globe, RefreshCw } from 'lucide-react';
import confetti from 'canvas-confetti';

const aiRoboImageUrl = new URL('../assets/images/ai_robo_showcase_1795771331035.jpg', import.meta.url).href;

export const Projects: React.FC = () => {
  const [isIframeLoading, setIsIframeLoading] = useState(true);
  const [isRoboHovered, setIsRoboHovered] = useState(false);

  const triggerConfetti = (e?: React.MouseEvent) => {
    const origin = e
      ? {
          x: e.clientX / window.innerWidth,
          y: e.clientY / window.innerHeight,
        }
      : { y: 0.6 };

    confetti({
      particleCount: 100,
      spread: 80,
      origin,
    });
  };

  return (
    <section id="projects" className="py-24 relative bg-[#050505] overflow-hidden border-t border-white/10">
      {/* Background Orbs & Glows */}
      <div className="absolute top-1/3 left-10 w-[500px] h-[500px] bg-orange-600/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-indigo-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-white/[0.08] via-white/[0.04] to-white/[0.08] backdrop-blur-md border border-white/10 text-orange-400 text-xs font-mono uppercase tracking-[0.2em] font-bold shadow-lg shadow-black/40">
            <Code className="w-3.5 h-3.5 text-orange-500" />
            <span>FEATURED PROJECT</span>
          </div>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white font-heading tracking-tighter uppercase">
            PERSONAL <span className="text-gradient-orange">PROJECTS</span>
          </h2>
        </div>

        {/* Premium Project Showcase Glassmorphism Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white/[0.04] backdrop-blur-xl rounded-[24px] p-6 sm:p-10 border border-white/[0.08] hover:border-orange-500/40 shadow-2xl shadow-orange-500/5 transition-all duration-500 relative overflow-hidden group"
        >
          {/* Subtle Ambient Background Gradient */}
          <div className="absolute -inset-1 bg-gradient-to-r from-orange-500/15 via-amber-500/10 to-indigo-500/10 rounded-[24px] opacity-0 group-hover:opacity-100 transition duration-500 pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center relative z-10">
            
            {/* Left Side: AI Robot Keeping Hand on Real-Time Web Development Projects */}
            <div className="lg:col-span-5 flex flex-col justify-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                animate={{
                  scale: isRoboHovered ? 1.02 : 1,
                }}
                viewport={{ once: true }}
                transition={{ type: 'spring', stiffness: 220, damping: 22 }}
                onMouseEnter={() => setIsRoboHovered(true)}
                onMouseLeave={() => setIsRoboHovered(false)}
                onClick={(e) => triggerConfetti(e)}
                className="relative rounded-[22px] overflow-hidden border border-orange-500/25 bg-[#050505] shadow-[0_0_40px_rgba(249,115,22,0.12)] cursor-pointer group/robo"
                style={{
                  borderColor: isRoboHovered ? 'rgba(249, 115, 22, 0.7)' : undefined,
                  boxShadow: isRoboHovered ? '0 0 55px rgba(249, 115, 22, 0.28)' : undefined,
                }}
              >
                {/* Ambient Edge Glow */}
                <div
                  className={`absolute -inset-1 bg-gradient-to-br from-orange-500/25 via-amber-500/15 to-indigo-500/20 blur-xl transition duration-500 pointer-events-none ${
                    isRoboHovered ? 'opacity-90' : 'opacity-45'
                  }`}
                />

                {/* AI Robot Artwork */}
                <div className="relative aspect-square w-full overflow-hidden bg-[#050505]">
                  <img
                    src={aiRoboImageUrl}
                    alt="AI Robot keeping hand on Real-Time Web Development Projects"
                    referrerPolicy="no-referrer"
                    className={`w-full h-full object-cover object-center transition-transform duration-700 ${
                      isRoboHovered ? 'scale-[1.05]' : 'scale-100'
                    }`}
                  />

                  {/* Subtle Bottom & Edge Vignette for Seamless Glass Integration */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-90 pointer-events-none" />

                  {/* Holographic Hand-Contact Glow Pulse */}
                  <motion.div
                    animate={{
                      opacity: isRoboHovered ? [0.7, 1, 0.7] : [0.4, 0.75, 0.4],
                      scale: isRoboHovered ? [1, 1.18, 1] : [0.95, 1.05, 0.95],
                    }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute bottom-14 right-8 w-28 h-12 rounded-full bg-orange-500/30 blur-xl pointer-events-none"
                  />

                  {/* Interactive Holographic Label Under the Robot's Hand */}
                  <a
                    href="https://yashwanthwebproject.netlify.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => {
                      e.stopPropagation();
                      triggerConfetti(e);
                    }}
                    className={`absolute bottom-3 sm:bottom-4 inset-x-3 sm:inset-x-4 flex items-center justify-between gap-2.5 sm:gap-3 px-3 sm:px-4 py-2.5 sm:py-3.5 rounded-2xl bg-[#0a0a0f]/85 backdrop-blur-xl border transition-all duration-300 group/label ${
                      isRoboHovered
                        ? 'border-orange-400 shadow-[0_0_32px_rgba(249,115,22,0.4)] bg-[#12101a]/95'
                        : 'border-orange-500/40 shadow-[0_0_25px_rgba(249,115,22,0.22)] hover:border-orange-400'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                      <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-orange-500 animate-pulse shrink-0 shadow-[0_0_10px_rgba(249,115,22,0.9)]" />
                      <span className="text-xs sm:text-base font-bold text-white font-heading tracking-wide truncate group-hover/label:text-orange-300 transition-colors">
                        Real-Time Web Development Projects
                      </span>
                    </div>
                    <ExternalLink className="w-4 h-4 text-orange-400 shrink-0 group-hover/label:translate-x-0.5 group-hover/label:-translate-y-0.5 transition-transform" />
                  </a>
                </div>
              </motion.div>
            </div>

            {/* Right Side: TV-Shaped Studio Display Frame displaying Real-Time Web Development Projects */}
            <div className="lg:col-span-7 relative w-full">
              <motion.div
                animate={{
                  scale: isRoboHovered ? 1.015 : 1,
                }}
                whileHover={{ scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 250, damping: 20 }}
                className="relative group/monitor"
              >
                {/* Ambient Orange Glow Behind Studio Display */}
                <div
                  className={`absolute -inset-2 rounded-[28px] bg-gradient-to-r from-orange-500/35 via-amber-500/20 to-indigo-500/30 blur-xl transition duration-500 pointer-events-none ${
                    isRoboHovered ? 'opacity-95' : 'opacity-40 group-hover/monitor:opacity-80'
                  }`}
                />

                {/* TV-Shaped Studio Display Metallic Frame */}
                <div
                  className={`relative bg-[#0d0d12] rounded-[24px] border p-2 sm:p-3 shadow-2xl shadow-orange-500/10 transition-all duration-300 ${
                    isRoboHovered
                      ? 'border-orange-400/80 shadow-[0_0_45px_rgba(249,115,22,0.3)]'
                      : 'border-white/15 group-hover/monitor:border-orange-500/40'
                  }`}
                >
                  {/* Top Monitor Bar / Bezel Header */}
                  <div className="bg-[#14141d] rounded-t-[18px] px-3 sm:px-4 py-2.5 flex items-center justify-between gap-2 border-b border-white/10 text-xs font-mono">
                    <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                      <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-red-500/80 border border-red-400/50" />
                      <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-yellow-500/80 border border-yellow-400/50" />
                      <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-green-500/80 border border-green-400/50" />
                    </div>

                    <div
                      className={`flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1 rounded-full border text-[10px] sm:text-[11px] min-w-0 max-w-[180px] sm:max-w-sm truncate transition-all duration-300 ${
                        isRoboHovered
                          ? 'bg-orange-500/15 border-orange-400/60 text-orange-200 shadow-[0_0_15px_rgba(249,115,22,0.25)]'
                          : 'bg-black/60 border-white/10 text-white/80'
                      }`}
                    >
                      <Globe className="w-3 h-3 text-orange-400 shrink-0" />
                      <span className="truncate font-semibold">Real-Time Web Development Projects</span>
                    </div>

                    <a
                      href="https://yashwanthwebproject.netlify.app/"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => triggerConfetti(e)}
                      className="text-white/50 hover:text-orange-400 transition-colors flex items-center gap-1 text-[10px] shrink-0"
                      title="Open in new tab"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>

                  {/* Display Screen Container */}
                  <div className="relative w-full h-[320px] sm:h-[400px] lg:h-[440px] bg-black rounded-b-[18px] overflow-hidden border border-white/5 group-hover/monitor:shadow-[0_0_20px_rgba(249,115,22,0.15)] transition-all">
                    
                    {/* Glass Reflection Highlight */}
                    <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent pointer-events-none z-20 opacity-60 group-hover/monitor:opacity-30 transition-opacity" />

                    {/* Loading Skeleton */}
                    {isIframeLoading && (
                      <div className="absolute inset-0 bg-[#0a0a0f] z-10 flex flex-col items-center justify-center gap-3 p-6 text-center">
                        <RefreshCw className="w-6 h-6 text-orange-500 animate-spin" />
                        <span className="text-xs font-mono text-white/60">Loading Portfolio Showcase...</span>
                      </div>
                    )}

                    {/* Live Website Embedded Iframe */}
                    <iframe
                      src="https://yashwanthwebproject.netlify.app/"
                      className="w-full h-full rounded-b-[18px]"
                      loading="lazy"
                      scrolling="yes"
                      style={{ border: 'none' }}
                      title="My Web Development Portfolio"
                      onLoad={() => setIsIframeLoading(false)}
                    />
                  </div>

                  {/* iMac Metallic Stand */}
                  <div className="w-32 h-3.5 bg-gradient-to-b from-neutral-800 to-neutral-900 mx-auto rounded-b-md border-x border-b border-white/10 shadow-md" />
                  <div className="w-48 h-1.5 bg-gradient-to-r from-neutral-800 via-neutral-700 to-neutral-800 mx-auto rounded-full shadow-lg" />
                </div>
              </motion.div>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
};


