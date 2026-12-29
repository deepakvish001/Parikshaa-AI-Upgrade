Highway par ghar position `h` par hai, aur `n` stalls positions `p[0]`, `p[1]`, ..., `p[n-1]` par (kai ek jagah ho sakte hain). Stall ki **distance** `|p - h|` hai. **`k` sabse paas wale stalls ki positions print karo, sabse paas wala pehle.** Barabar distance par **chhoti position** pehle, aur aakhri (`k`-th) jagah bhi isi rule se tay hoti hai.

Positions 32-bit `int` me aati hain, par distance `3 · 10^9` tak ho sakti hai: 64-bit numbers use karo (C++ aur C me `long long`, Java me `long`).

`closestK(pos, h, k)` function likho (Python aur C me: `closest_k`; C me `n` bhi leta hai aur array `res` me likhta hai). Saare `n` stalls sort mat karo: random pivot wale **quickselect** se `k` sabse paas wale dhoondo, phir sirf un `k` ko sort karo. Input pehle se distance order me, ya sab ek jagah ho sakta hai.
