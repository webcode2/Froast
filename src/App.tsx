/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from 'motion/react';
import { 
  Orbit, 
  Activity, 
  Shield, 
  Cpu, 
  Database, 
  Signal, 
  Zap, 
  Lock,
  Search,
  Settings,
  Bell
} from 'lucide-react';
import { useState, useEffect } from 'react';

/**
 * Orbital Ring component that handles rotation and satellite positioning.
 */
const OrbitalRing = ({ 
  radius, 
  speed, 
  satellites = [], 
  clockwise = true,
  opacity = 0.3,
  dashed = true
}: { 
  radius: number; 
  speed: number; 
  satellites?: { size: number; color: string; label?: string; angle?: number }[];
  clockwise?: boolean;
  opacity?: number;
  dashed?: boolean;
}) => {
  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
      {/* The static ring line */}
      <div 
        className={`absolute rounded-full border border-blue-500/20`}
        style={{ 
          width: radius * 2, 
          height: radius * 2,
          opacity: opacity,
          borderStyle: dashed ? 'dashed' : 'solid'
        }}
      />
      
      {/* The rotating container for satellites */}
      <motion.div
        className="absolute flex items-center justify-center"
        style={{ width: radius * 2, height: radius * 2 }}
        animate={{ rotate: clockwise ? 360 : -360 }}
        transition={{ duration: speed, repeat: Infinity, ease: "linear" }}
      >
        {satellites.map((sat, i) => {
          const angle = sat.angle ?? (360 / satellites.length) * i;
          return (
            <div
              key={i}
              className="absolute group pointer-events-auto cursor-crosshair"
              style={{
                transform: `rotate(${angle}deg) translate(${radius}px) rotate(-${angle}deg)`,
              }}
            >
              <div 
                className={`rounded-full ${sat.color} shadow-lg relative`}
                style={{ width: sat.size, height: sat.size }}
              >
                {/* Glow effect */}
                <div className={`absolute inset-0 rounded-full blur-[4px] opacity-50 ${sat.color}`} />
                
                {/* Label on hover */}
                {sat.label && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap bg-slate-900/90 border border-blue-500/30 px-2 py-0.5 rounded text-[10px] font-mono text-blue-400 uppercase tracking-widest z-10">
                    {sat.label}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </motion.div>
    </div>
  );
};

export default function App() {
  const [time, setTime] = useState(new Date());
  const [systemLogs, setSystemLogs] = useState<string[]>([]);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    const logInterval = setInterval(() => {
      const logs = [
        "SYNCHRONIZING ORBITAL DATA...",
        "ENCRYPTED PACKET RECEIVED",
        "RECALIBRATING CORE MAGNITUDE",
        "STROLLING NODE 0x42 STABLE",
        "UPLINK SECURE",
        "BUFFERING EXTERNAL SENSORS",
      ];
      setSystemLogs(prev => [logs[Math.floor(Math.random() * logs.length)], ...prev].slice(0, 5));
    }, 3000);

    return () => {
      clearInterval(timer);
      clearInterval(logInterval);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#020617] text-slate-300 font-sans selection:bg-blue-500/30 overflow-hidden relative">
      {/* Background Grid */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{ 
          backgroundImage: `
            linear-gradient(to right, #60a5fa 1px, transparent 1px),
            linear-gradient(to bottom, #60a5fa 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px'
        }}
      />
      
      {/* Radial Gradient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-600/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Header */}
      <nav className="relative z-10 border-b border-blue-500/10 bg-slate-950/50 backdrop-blur-md px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
            <Orbit className="text-slate-950 w-5 h-5" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-bold tracking-[0.2em] text-white uppercase">Orbital Nexus</span>
            <span className="text-[10px] text-blue-400/70 font-mono">STATION ID: AS-2026-X4</span>
          </div>
        </div>
        
        <div className="flex items-center gap-8">
          <div className="hidden md:flex gap-6 text-[10px] uppercase tracking-widest font-medium">
            <a href="#" className="text-blue-400 hover:text-blue-300 transition-colors">Surveillance</a>
            <a href="#" className="hover:text-white transition-colors">Analytics</a>
            <a href="#" className="hover:text-white transition-colors">Archived</a>
          </div>
          
          <div className="flex items-center gap-4 border-l border-blue-500/20 pl-6">
            <Bell className="w-4 h-4 text-slate-500 hover:text-white cursor-pointer" />
            <Settings className="w-4 h-4 text-slate-500 hover:text-white cursor-pointer" />
            <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-[10px] font-bold">
              SJ
            </div>
          </div>
        </div>
      </nav>

      {/* Main Container */}
      <main className="relative grid grid-cols-1 lg:grid-cols-4 h-[calc(100vh-65px)] gap-px bg-blue-500/10">
        
        {/* Left Sidebar - Status */}
        <aside className="bg-slate-950/40 backdrop-blur-sm p-6 flex flex-col gap-6 order-2 lg:order-1">
          <section>
            <h3 className="text-[10px] uppercase tracking-[0.3em] text-slate-500 font-bold mb-4 flex items-center gap-2">
              <Activity className="w-3 h-3" /> System Health
            </h3>
            <div className="space-y-3">
              {[
                { label: 'Core Integrity', value: 98, color: 'bg-emerald-500' },
                { label: 'Uplink Signal', value: 72, color: 'bg-blue-500' },
                { label: 'Power Lattice', value: 45, color: 'bg-amber-500' },
              ].map((item) => (
                <div key={item.label} className="group">
                  <div className="flex justify-between text-[11px] mb-1.5 uppercase font-mono tracking-wider">
                    <span>{item.label}</span>
                    <span className="text-slate-400">{item.value}%</span>
                  </div>
                  <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
                    <motion.div 
                      className={`h-full ${item.color}`}
                      initial={{ width: 0 }}
                      animate={{ width: `${item.value}%` }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h3 className="text-[10px] uppercase tracking-[0.3em] text-slate-500 font-bold mb-4 flex items-center gap-2">
              <Signal className="w-3 h-3" /> Security Nodes
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {[1, 2, 3, 4].map(n => (
                <div key={n} className="bg-slate-900/50 border border-blue-500/10 p-3 rounded hover:border-blue-500/30 transition-colors cursor-pointer group">
                  <div className="w-full h-8 flex items-center justify-center mb-2">
                    <Shield className={`w-4 h-4 ${n % 3 === 0 ? 'text-amber-500' : 'text-blue-500'} group-hover:scale-110 transition-transform`} />
                  </div>
                  <div className="text-[9px] uppercase tracking-tighter text-center text-slate-500 font-mono">NODE-0{n}</div>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-auto">
            <div className="bg-blue-600/10 border border-blue-500/20 p-4 rounded-lg">
              <div className="flex items-center gap-2 text-blue-400 mb-2">
                <Zap className="w-4 h-4 fill-current" />
                <span className="text-[10px] font-bold uppercase tracking-widest">Active Pulse</span>
              </div>
              <p className="text-[11px] leading-relaxed text-slate-400">
                Nexus is currently processing orbital oscillations at 4.2 THz. No anomalies detected in current cycle.
              </p>
            </div>
          </section>
        </aside>

        {/* Center - Orbital System */}
        <section className="col-span-1 lg:col-span-2 bg-slate-950/20 flex items-center justify-center relative overflow-hidden order-1 lg:order-2">
          {/* Orbital Visualization */}
          <div className="absolute inset-0 flex items-center justify-center scale-75 sm:scale-100">
            
            {/* Core Node */}
            <div className="relative z-10">
              <motion.div 
                className="w-16 h-16 bg-slate-950 border-2 border-blue-500 rounded-full flex items-center justify-center relative shadow-[0_0_50px_rgba(59,130,246,0.3)]"
                animate={{ boxShadow: ["0 0 20px rgba(59,130,246,0.2)", "0 0 60px rgba(59,130,246,0.5)", "0 0 20px rgba(59,130,246,0.2)"] }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                <div className="w-10 h-10 bg-blue-500/10 rounded-full flex items-center justify-center border border-blue-500/20">
                  <Cpu className="text-blue-400 w-5 h-5" />
                </div>
                
                {/* Core Crosshair */}
                <div className="absolute -inset-8 pointer-events-none opacity-20">
                  <div className="absolute top-1/2 left-0 right-0 h-px bg-blue-500" />
                  <div className="absolute left-1/2 top-0 bottom-0 w-px bg-blue-500" />
                </div>
              </motion.div>
              
              {/* Core Legend */}
              <div className="absolute top-20 left-1/2 -translate-x-1/2 text-center pointer-events-none">
                <div className="text-[10px] font-bold text-white uppercase tracking-[0.4em]">Central Core</div>
                <div className="text-[8px] text-blue-400 font-mono mt-1 tracking-widest">LATTICE STABLE</div>
              </div>
            </div>

            {/* Orbital Rings */}
            <OrbitalRing 
              radius={100} 
              speed={20} 
              satellites={[
                { size: 6, color: 'bg-blue-400', label: 'Monitor-A', angle: 45 },
                { size: 4, color: 'bg-slate-400', label: 'Relay-01', angle: 210 }
              ]} 
              dashed={false}
              opacity={0.1}
            />
            
            <OrbitalRing 
              radius={180} 
              speed={45} 
              clockwise={false}
              satellites={[
                { size: 8, color: 'bg-indigo-500', label: 'Storage-Primary' },
                { size: 5, color: 'bg-cyan-400', label: 'Encryption-X' },
                { size: 4, color: 'bg-slate-600', label: 'Drone-6' }
              ]} 
              opacity={0.2}
            />

            <OrbitalRing 
              radius={260} 
              speed={90} 
              satellites={[
                { size: 10, color: 'bg-blue-600', label: 'DeepSpace Uplink' },
                { size: 3, color: 'bg-blue-200', label: 'Beacon-4', angle: 120 }
              ]}
              opacity={0.05}
              dashed={true}
            />

            {/* Technical HUD Elements around the system */}
            <div className="absolute inset-0 w-full h-full pointer-events-none opacity-20 border border-blue-500/5 rounded-full m-12 animate-pulse" />
            <div className="absolute inset-0 w-full h-full pointer-events-none opacity-10 border-2 border-blue-500/5 rounded-full m-24" />
          </div>

          {/* HUD Overlay - Bottom Left (Time) */}
          <div className="absolute bottom-10 left-10 p-4 border-l border-blue-500/40 bg-slate-950/20 backdrop-blur-md hidden md:block">
            <div className="text-[32px] font-mono font-light text-white tracking-wider flex items-baseline gap-2">
              {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
              <span className="text-xs text-blue-500 font-bold uppercase tracking-widest">UTC</span>
            </div>
            <div className="text-[10px] text-slate-500 uppercase tracking-[0.3em] font-bold mt-1">
              SYSTEM TIME SYNCHRONIZED
            </div>
          </div>
          
          {/* HUD Overlay - Top Right (Search/Quick) */}
          <div className="absolute top-10 right-10 flex gap-4 hidden md:flex">
             <div className="bg-slate-900/80 p-2 rounded-full border border-blue-500/20 hover:border-blue-500/50 transition-all cursor-pointer">
               <Search className="w-4 h-4 text-blue-400" />
             </div>
             <div className="bg-slate-900/80 p-2 px-4 rounded-full border border-blue-500/20 text-[10px] font-bold tracking-widest uppercase flex items-center gap-2">
               <Lock className="w-3 h-3 text-emerald-500" /> Secure Mode
             </div>
          </div>
        </section>

        {/* Right Sidebar - Logic/Logs */}
        <aside className="bg-slate-950/40 backdrop-blur-sm p-6 flex flex-col gap-8 order-3">
          
          <section className="flex-1">
             <div className="flex items-center justify-between mb-4">
               <h3 className="text-[10px] uppercase tracking-[0.3em] text-slate-500 font-bold flex items-center gap-2">
                 <Database className="w-3 h-3" /> Live Feed
               </h3>
               <span className="text-[8px] bg-blue-500/20 text-blue-400 px-1.5 py-0.5 rounded font-mono">REAL-TIME</span>
             </div>
             
             <div className="flex flex-col gap-3">
               <AnimatePresence mode="popLayout">
                 {systemLogs.map((log, i) => (
                   <motion.div 
                     key={`${log}-${i}`}
                     initial={{ opacity: 0, x: 20 }}
                     animate={{ opacity: 1, x: 0 }}
                     exit={{ opacity: 0, x: -20 }}
                     className="flex gap-3 items-start group"
                   >
                     <div className="mt-1.5 w-1 h-1 bg-blue-500 rounded-full group-hover:scale-150 transition-transform" />
                     <div className="flex flex-col">
                       <span className="text-[10px] font-mono text-slate-300 leading-tight group-hover:text-blue-400 transition-colors uppercase cursor-default">
                         {log}
                       </span>
                       <span className="text-[8px] text-slate-600 font-mono">[{new Date().getSeconds() + i}s AGO]</span>
                     </div>
                   </motion.div>
                 ))}
               </AnimatePresence>
             </div>
          </section>

          <section>
             <h3 className="text-[10px] uppercase tracking-[0.3em] text-slate-500 font-bold mb-4 flex items-center gap-2">
               <Zap className="w-3 h-3" /> Data Flow
             </h3>
             <div className="h-24 flex items-end gap-1 px-1">
               {[...Array(20)].map((_, i) => (
                 <motion.div
                   key={i}
                   className="flex-1 bg-blue-500/20 rounded-t-sm"
                   animate={{ 
                     height: [
                       `${10 + Math.random() * 80}%`, 
                       `${10 + Math.random() * 80}%`, 
                       `${10 + Math.random() * 80}%`
                     ] 
                   }}
                   transition={{ 
                     duration: 2 + Math.random() * 2, 
                     repeat: Infinity,
                     ease: "easeInOut"
                   }}
                 />
               ))}
             </div>
          </section>

          <button className="w-full py-4 border border-blue-500/30 bg-blue-500/5 hover:bg-blue-500/10 text-blue-400 text-[11px] font-bold uppercase tracking-[0.4em] rounded transition-all active:scale-[0.98]">
            Initiate Protocol
          </button>
        </aside>

      </main>

      {/* Footer Branding */}
      <footer className="absolute bottom-4 right-6 pointer-events-none opacity-20">
         <div className="text-[8px] font-mono text-right flex flex-col uppercase tracking-[0.2em]">
           <span>Proprietary System G-AI 2.0</span>
           <span>Orbital-Nexus Core OS v4.11</span>
         </div>
      </footer>
    </div>
  );
}
