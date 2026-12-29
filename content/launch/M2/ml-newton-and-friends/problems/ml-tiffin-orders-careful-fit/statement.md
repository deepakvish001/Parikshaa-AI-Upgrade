Fit `y = c + a e^{bx}` with damped Gauss-Newton tries.

At time `x` (weeks) there were `y` orders, and the curve is

$$m(x) = c + a e^{b x}$$

Minimise the miss $C = \sum_i (m(x_i) - y_i)^2$. Let $p = (a, b, c)$, $r$ the column of $m(x_i) - y_i$, and $J$ one row per reading with the slopes of $m(x_i)$ for `a`, `b`, `c`. One **try**:

1. Jump $s$ from $(J^\top J + \text{damp} \cdot I) \, s = -J^\top r$.
2. Promised drop $q = C - \|r + J s\|^2$. If $q \le 10^{-8} (1 + C)$, stop at once; this try changes nothing.
3. The try is **good** when the true miss at $p + s$ is finite and the true drop is at least $0.1 q$.
4. Good: $p \leftarrow p + s$ and `damp / 3`, but never below `0.0001`. Otherwise $p$ stays and `damp` becomes `4 * damp`.

**Write `careful_fit(x, y, start, damp, tries)`.** `x`, `y` are float arrays of shape `(n,)`; `start` holds `a, b, c`. Make at most `tries` tries.

**Return three things:** the last $p$, shape `(3,)`, its miss $C$, and the last `damp`. Do not change the inputs.

An $e^{bx}$ too large for a float counts as not finite. There may be fewer readings than unknowns, all `x` may be equal, and `a` may start at 0.
