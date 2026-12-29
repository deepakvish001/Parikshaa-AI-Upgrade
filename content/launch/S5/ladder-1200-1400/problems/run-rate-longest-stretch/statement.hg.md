Tumhe ek club ke `n` match days ke total runs `r[0], r[1], ..., r[n - 1]` aur ek target `T` diya hai.

Din `i` se din `j` tak ke **lagaatar** dino ke stretch ka average `(r[i] + ... + r[j]) / (j - i + 1)` hai. **Theek** `T` ke barabar average bhi chalta hai.

**Aise sabse lambe stretch ki lambai print karo jiska average kam se kam `T` ho**, ya `0` agar ek din bhi `T` tak na pahunche.

Jaise `T = 4` aur totals `3 1 6 2 1 5` me stretch `6 2` ka average 4 hai aur koi lamba stretch 4 tak nahi pahunchta, isliye jawab `2` hai.

`longestStretch(r, T)` function likho (Python aur C me: `longest_stretch`) jo lambai lautaaye. Season me `100000` match days ho sakte hain, isliye har stretch, lagbhag `5 · 10^9`, check karna bahut slow hai.
