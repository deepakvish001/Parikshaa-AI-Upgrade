`rain_errors(u, v, mean, sd, n)` theek karo, jo uniform draws se normal errors banata hai.

Draws $(u, v)$ ke ek pair ke liye:

1. Point ki $(0, 0)$ se doori $R$ wo $r \ge 0$ hai jiske liye $1 - e^{-r^2/2} = u$ (to $u = 0$ centre).
2. Disha ek poore turn ka $v$ hissa hai, positive x-axis se positive y-axis ki taraf ($v = 0.25$ seedha upar).
3. Point ke $x$ aur $y$ mean 0 aur sd 1 wali do errors hain. Har ek ko `sd` se scale karo, phir `mean` jodo.

`u` aur `v` 1-D float arrays hain, har pair ki ek value. `n` errors $x_1, y_1, x_2, \dots$ order me return karo; `n` odd ho to aakhri $y$ chhodo.

Starter ki galtiyan:

- `mean` 0 par pair ki doosri error kabhi 0 se neeche nahi aati;
- kabhi kabhi error `inf` ya `nan`;
- doosre `mean` par `sd` badalne se errors ka beech hil jaata hai.

**`rain_errors(u, v, mean, sd, n)` theek karo.** Ek se zyada galti ho sakti hai. Inputs ko mat badalna. Aas paas ka program sahi hai.
