One network cleans photos of every day, from a little spoiled to fully spoiled. So it must be told which day it is looking at. The plain number 730 is a poor signal, so the day is first turned into a row of `d` numbers between -1 and 1, its **code**.

Let `half` be `d // 2`. For $k = 0, 1, \ldots, half - 1$ the frequency is

$$f_k = P^{-k / half}$$

where `P` is a given number. The code of day `t` holds first the `half` values $\sin(t \cdot f_k)$, then the `half` values $\cos(t \cdot f_k)$, angles in radians. **If `d` is odd, one `0` is added at the end.**

Then the code steers a feature map with `C` channels. Multiply the code (a row) by the matrix `weights` of shape `(d, 2 * C)`. The first `C` results are the scales $s_c$, the last `C` the shifts $m_c$, one of each per channel. Every number $h$ of channel $c$ becomes

$$h \cdot (1 + s_c) + m_c$$

**Write `read_the_clock(days, d, P, weights, maps)`.** `days` is an integer array of shape `(N,)`, one day for each photo, and `maps` a float array of shape `(N, C, H, W)`. Return two arrays: the codes, shape `(N, d)`, and the new maps, shape `(N, C, H, W)`. Do not change the inputs.
