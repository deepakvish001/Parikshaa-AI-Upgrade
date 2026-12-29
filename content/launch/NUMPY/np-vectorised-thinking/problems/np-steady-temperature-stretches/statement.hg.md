`temps` me `n` readings hain, har minute ek. Lagataar `w` readings ka hissa **steady** hai agar uski sabse badi reading minus sabse chhoti `d` se zyada na ho.

**Steady hisse gino, aur batao pehla kis minute se shuru hota hai.** Hisse overlap kar sakte hain, aur minutes 1 se gine jaate hain. Koi steady hissa nahi to start `-1` hai.

`steady_stretches(temps, w, d)` likho. `temps` length `n` ka NumPy integer array hai, aur `1 ≤ w ≤ n`. Do integers `(count, first_start)` return karo.
