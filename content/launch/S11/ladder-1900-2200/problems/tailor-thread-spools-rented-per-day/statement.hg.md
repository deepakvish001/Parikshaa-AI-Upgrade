Tailor ke paas `n` orders ek tay line me hain, aur order `i` ko `col[i]` rang ka dhaaga chahiye. Wo line ko theek `k` kaam ke dinon me baant-ti hai: har din line ke agle orders leta hai, kam se kam ek.

Har din, us din ke har rang ke liye, spool us rang ke **pehle** order par machine par chadhta hai aur us din ke **aakhri** order ke baad utarta hai. Kiraya dono ke beech har kadam ka 1 rupaya hai: agar pehla aisa order line me position `p` par aur aakhri position `q` par hai, to us din us rang ka kharch `q − p` hai.

**k dinon ka sabse kam total kiraya nikaalo.**

Function `minRent(n, k, col)` likho (Python aur C me: `min_rent`) jo ye number lautaye.
