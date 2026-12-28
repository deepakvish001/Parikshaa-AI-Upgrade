Ek nursery paudhe ka naam uske sabse paas ke record se rakhti hai. Har record mein `d` naap hain, alag alag units mein (height millimetre mein, patton ki ginti, weight gram mein), isliye farq ko **records mein us naap ke standard deviation** mein gina jaata hai. Paudhe $q$ aur record $x_i$ ke liye:

$$r_i = \sqrt{\sum_{j:\ s_j > 0} \left(\frac{q_j - x_{ij}}{s_j}\right)^2}, \qquad s_j = \sqrt{\frac{1}{n} \sum_{i=1}^{n} (x_{ij} - \bar x_j)^2}$$

Yahan $\bar x_j$ naap $j$ ka mean hai `n` records par, aur $s_j$ uska standard deviation (`n` se divide). Jis naap ka $s_j = 0$ ho wo kuch nahi batata aur chhod diya jaata hai.

Editor ka program bina error ke chalta hai, par staff ki shikayat hai:

- **Akela** check kiya gaya paudha kitna bhi bada ho, use hamesha wahi naam milta hai.
- Wahi paudha alag alag paudhon ke saath check karne par **alag naam** paata hai.

**`name_plants(X, name, Q)` theek karo.** `X` shape `(n, d)` ka integer array hai, `name` ki length `n` hai, aur `Q` shape `(m, d)` ka integer array, `m` paudhe jinka naam rakhna hai. Har paudhe ke liye sabse paas ke record ka naam aur uski distance $r$ return karo, length `m` ke do arrays. Jin distances ka farq zyada se zyada `1e-9` ho wo barabar hain: tab **sabse chhote index** wala record naam deta hai. Saare naap chhoot jaayein to saari distances 0 hain. Inputs ko mat badalna.
