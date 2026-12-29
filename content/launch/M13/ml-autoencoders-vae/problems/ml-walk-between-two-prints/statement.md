Walk from one code to another in two ways, straight and along an arc, and decode every step into pixels.

**Write `walk_prints(A, B, W, c, m)`.** `A` and `B` have shape `(n, k)`: row `i` of each makes pair `i` of codes $a$ and $b$. `W` is `(k, d)`, `c` is `(d,)`. The time $s$ takes `m` evenly spaced values from 0 to 1, both ends included.

**Straight walk:** $z(s) = (1 - s)a + sb$

**Arc walk**, with $\theta$ the angle between $a$ and $b$ in radians, from 0 to $\pi$:

$$z(s) = \frac{\sin((1 - s)\theta)}{\sin\theta}a + \frac{\sin(s\theta)}{\sin\theta}b$$

The codes keep their own lengths in this formula. When $a$ or $b$ is all zeros, or $|\cos\theta| > 0.9995$ (almost the same or opposite direction), the arc walk of that pair is the same as the straight walk.

The decoder is $x = \sigma(z W + c)$, with $\sigma(u) = 1 / (1 + e^{-u})$ on each pixel; $z$ is a row of `k` numbers.

**Return two arrays of shape `(n, m, d)`**: the decoded straight walks, then the decoded arc walks. Do not change the inputs.
