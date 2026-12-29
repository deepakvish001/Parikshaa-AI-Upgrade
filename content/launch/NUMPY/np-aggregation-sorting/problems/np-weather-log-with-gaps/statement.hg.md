**`summarise(temps)` likho.** `temps` shape `(d, h)` ka float NumPy array hai: har din ki ek row, har station ka ek column, aur jahan sensor fail hua wahan `NaN` (log me `x`). Do cheezein return karo.

1. Har station ke liye order me ek tuple `(count, mean, hottest)` wali list: asli readings ki ginti, unka mean, aur sabse badi reading ka din (`1` se). Kai dinon me wahi ho to sabse pehla lo. Bina reading wale station ka `(0, 0.0, 0)`.
2. Wo din (`1` se) jiska **us din maujood readings ka average** sabse bada hai. Bina reading wale din chhod do; tie par sabse pehla din. Poora log khaali ho to ye `0` hai.
