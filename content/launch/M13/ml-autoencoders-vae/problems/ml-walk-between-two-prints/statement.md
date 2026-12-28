A block-printing workshop keeps each print as a short **code** of `k` numbers. A decoder turns any code back into `d` pixels. To invent new prints, the workshop walks from one code to another and decodes every step.

Take a pair of codes $a$ and $b$ and the time $s$, which goes from 0 to 1 in `m` evenly spaced values, both ends included. There are two walks.

**Straight walk:** $z(s) = (1 - s)\,a + s\,b$

**Arc walk**, where $\theta$ is the angle between $a$ and $b$ in radians, from 0 to $\pi$:

$$z(s) = \frac{\sin((1 - s)\,\theta)}{\sin\theta}\,a + \frac{\sin(s\,\theta)}{\sin\theta}\,b$$

The codes keep their own lengths in this formula. For some pairs the arc is not usable: when $a$ or $b$ is all zeros, or when $|\cos\theta| > 0.9995$ (almost the same or almost the opposite direction). For such a pair the arc walk is the same as the straight walk.

The decoder is $x = \sigma(z W + c)$, with $\sigma(u) = 1 / (1 + e^{-u})$ on each pixel. Here $z$ is a row of `k` numbers.

**Write `walk_prints(A, B, W, c, m)`.** `A` and `B` have shape `(n, k)`: row `i` of each makes pair `i`. `W` has shape `(k, d)` and `c` has shape `(d,)`. Return two arrays of shape `(n, m, d)`: the decoded prints of the straight walks, then those of the arc walks. Do not change the inputs.
