`n` orders ek tay line me hain, aur order `i` ko `col[i]` rang ka dhaaga chahiye. Line ko theek `k` kaam ke dinon me baanta jaata hai: har din line ke agle orders leta hai, kam se kam ek. **k dinon ka sabse kam total kiraya nikaalo.**

- Har din, us din ke har rang ke liye, spool us rang ke **pehle** order par machine par chadhta hai aur us din ke **aakhri** order ke baad utarta hai.
- Dono ke beech har kadam ka kiraya 1 rupaya hai: agar pehla aisa order line me position `p` par aur aakhri position `q` par hai, to us din us rang ka kharch `q − p` hai.

Function `minRent(n, k, col)` likho (Python aur C me: `min_rent`) jo ye number lautaye.
