Turn each photo's day number into a sinusoidal code, and use it to scale and shift the channels of a feature map (FiLM).

**Write `read_the_clock(days, d, P, weights, maps)`.** `days` is an integer array `(N,)`, one day per photo. `maps` is a float array `(N, C, H, W)`. `weights` is `(d, 2 * C)`.

**Code.** Let `half` be `d // 2`. For $k = 0, 1, \ldots, half - 1$:

$$f_k = P^{-k / half}$$

`P` is a given number. The code of day `t` holds first the `half` values $\sin(t \cdot f_k)$, then the `half` values $\cos(t \cdot f_k)$ (radians). **If `d` is odd, one `0` is added at the end.**

**Steering.** Multiply the code (a row) by `weights`. The first `C` results are scales $s_c$, the last `C` shifts $m_c$, one of each per channel. Every number $h$ of channel $c$ becomes

$$h \cdot (1 + s_c) + m_c$$

**Return the codes `(N, d)` and the new maps `(N, C, H, W)`.** Do not change the inputs.
