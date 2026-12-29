**`R` × `C` grid ke har square ki depth aise chuno ki khodne ke coins minus payments sabse bada ho, aur wo number lautao.** Har depth `d` `0` se `K` tak ka whole number hai. Square ko depth `d` tak khodne se `g_d` coins milte hain; har square ki apni list `g_1, ..., g_K` hai. Values negative ho sakti hain. Depth `0` se `0` coins.

Side share karne wale har do squares ke liye, depths `a` aur `b`: agar `a + b > T`, to `P · (a + b - T)` coins bharo, yaani `T` se upar **har** unit ke `P`. `a + b ≤ T` ho to kuch nahi.

`bestDig(R, C, K, T, P, gain)` likho (Python aur C me: `best_dig`) jo ise lautaye.
