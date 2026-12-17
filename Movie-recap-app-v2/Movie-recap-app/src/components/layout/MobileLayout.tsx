import type { ReactNode } from 'react';
import { BottomNav } from './BottomNav';

interface Props {
  children: ReactNode;
  title?: string;
  showNav?: boolean;
}

export function MobileLayout({ children, title, showNav = true }: Props) {
  return (
    <div className="min-h-screen bg-black text-white flex justify-center">
      {/* Mobile frame */}
      <div className="w-full max-w-[430px] min-h-screen bg-[#0A0A0A] relative overflow-hidden flex flex-col">
        {title && (
          <header className="sticky top-0 z-20 bg-[#0A0A0A]/95 backdrop-blur border-b border-white/10 px-4 py-3 shrink-0">
            <h1 className="text-base font-semibold text-white">{title}</h1>
          </header>
        )}
        {/* Content area with bottom nav spacing */}
        <main className={`flex-1 ${showNav ? 'pb-20' : 'pb-6'} overflow-y-auto`}>
          {children}
        </main>
        {showNav && <BottomNav />}
      </div>
    </div>
  );
}
