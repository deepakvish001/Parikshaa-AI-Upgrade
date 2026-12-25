Mandi me `n` stalls aur `m` two-way galiyan hain. Porter stall `1` se shuru karta hai. Gali `j`, `u[j]` aur `v[j]` ko jodti hai, chalne me `len[j]` minute leti hai, aur us par zyada se zyada `cap[j]` wazan ka bojh le ja sakte hain.

Alag alag stalls par `s` dukaanein hain. Porter ko unme se **koi bhi `k`** ek ek karke nipatani hain: wo sar par `x` wazan ka bojh lekar stall `1` se dukaan tak jaata hai, aur phir khaali sar stall `1` par lautta hai. **Bojh ke saath wo sirf `cap ≥ x` wali galiyan le sakta hai. Bina bojh ke har gali chalegi.** Kul chalne ka time zyada se zyada `T` ho.

**Wo sabse bada poora number `x ≥ 1` batao jiske liye ye ho sake.** Agar `x = 1` bhi kaam na kare, to jawab `-1` hai.

Function `largestLoad(n, k, T, shops, lanes)` likho (Python aur C me: `largest_load`), jahan har lane `u, v, len, cap` hai.
