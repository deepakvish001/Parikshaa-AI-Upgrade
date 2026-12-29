Har photo ke day number ko sinusoidal code mein badlo, aur us code se feature map ke channels ko scale aur shift karo (FiLM).

**`read_the_clock(days, d, P, weights, maps)` likho.** `days` integer array `(N,)` hai, har photo ka ek din. `maps` float array `(N, C, H, W)` hai. `weights` `(d, 2 * C)` hai.

**Code.** `half` ko `d // 2` maano. $k = 0, 1, \ldots, half - 1$ ke liye:

$$f_k = P^{-k / half}$$

`P` diya hua number hai. Din `t` ke code mein pehle `half` values $\sin(t \cdot f_k)$, phir `half` values $\cos(t \cdot f_k)$ (radians). **`d` odd ho to aakhir mein ek `0` jodo.**

**Steering.** Code (ek row) ko `weights` se multiply karo. Pehle `C` results scales $s_c$ hain, aakhri `C` shifts $m_c$, har channel ka ek-ek. Channel $c$ ka har number $h$ ye banta hai:

$$h \cdot (1 + s_c) + m_c$$

**Codes `(N, d)` aur naye maps `(N, C, H, W)` return karo.** Inputs ko mat badalna.
