Hangar me ek fuel tank hai jisme zyada se zyada `C` litre aate hain, aur `n` steps ka ek plan hai. Step `i` ek number `d[i]` hai:

- agar `d[i] ≥ 0` ho to `d[i]` litre daalo; jo nahi samata wo **zameen par gir jaata hai**;
- agar `d[i] < 0` ho to `-d[i]` litre nikaalo; tank me kam ho to jitna hai utna hi nikalta hai.

Tumhe do tarah ke `q` operations sambhalne hain:

- `1 i v`: ab se step `i` ki value `v` hai;
- `2 l r x`: tank me `x` litre hain, aur steps `l` se `r` tak order me chalaye jaate hain.

**Har kind 2 operation ke liye batao ki aakhir me tank me kitne litre bache aur kul kitne litre gire.** Aisa sawaal plan ko nahi badalta.

Function `tankLog(C, d, ops)` likho (Python aur C me: `tank_log`) jo har kind 2 operation ke liye ek jodi `(level, spilled)` lautaye.
