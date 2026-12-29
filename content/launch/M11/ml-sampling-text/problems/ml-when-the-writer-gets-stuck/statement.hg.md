Dhoondo ki text generator kahan loop me atka hai: kai steps tak agle word par lagbhag pakka hota hai, isliye entropy kam rehti hai.

Ek step ki **entropy**, bits me, hai

$$H = -\sum_{i} p_i \log_2 p_i$$

jahan $p_i$ word $i$ ki chance hai. Chance 0 wala word kuch nahi jodta. Step ke **effective choices** $2^{H}$ hain: 4 words me barabar chunaav se theek 4.

**`read_run(P, line, r)` likho.** `P` `(m, n)` shape ka float array hai, har row ek step: `n` words ko di gayi chances. **Teen cheezein return karo:**

1. `m` entropies ka array,
2. `m` effective choices ka array,
3. `r` lagaataar steps ke **pehle** stretch ka pehla step jiski saari entropies `line` se **strictly neeche** hon, ya `-1` agar koi nahi. Steps 0 se numbered hain.
