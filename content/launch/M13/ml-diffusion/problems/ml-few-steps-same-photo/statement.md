Restore photos from day `T` of a diffusion model using only `K` of the days (DDIM with a noise knob).

**Write `few_steps(x, A, c, share, K, eta, noise)`.** `x` `(N, D)`: photos of day `T`. `A` `(D, D)`, `c` `(D,)`. `share` `(T,)`: `share[0]` belongs to day 1. `eta` `(N,)`, from 0 to 1. `noise` `(K, N, D)`: `noise[0]` for the first jump, `noise[1]` for the second, and so on.

**Days.** The stops are

$$d_j = \left\lceil \frac{j \cdot T}{K} \right\rceil, \quad j = K, K-1, \ldots, 1$$

($\lceil \cdot \rceil$ rounds up.) After $d_1$ comes day 0, the clean photo. $s_t$ is the share left after day $t$; $s_0 = 1$.

**One jump** from day $a$ to an earlier day $b$, for photos $x$:

- $e = \text{guess}(x, a)$, the noise guess. The starter's `guess_noise(x, day, T, A, c)` returns `x @ A + day / T * c`; `day` is the real day.
- Clean guess (not clipped):

$$g = \frac{x - \sqrt{1 - s_a} \cdot e}{\sqrt{s_a}}$$

- Fresh spread:

$$\sigma = \eta \cdot \sqrt{\frac{1 - s_b}{1 - s_a}} \cdot \sqrt{1 - \frac{s_a}{s_b}}$$

- New photo = $\sqrt{s_b}\, g$ + **a non-negative multiple of** $e$ + $\sigma z$, with $z$ the fresh noise. Choose the multiple so old and fresh noise together have variance exactly $1 - s_b$ ($e$ and $z$ independent, variance 1).

**Return the clean photos `(N, D)`.** Do not change the inputs.
