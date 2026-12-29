Run the DDPM reverse process from day `T` to day 1, clipping the clean guess at every step.

**Write `walk_back(x, A, c, betas, noise)`.** `x` `(N, D)`: photos of day `T`. `A` `(D, D)`, `c` `(D,)`, `betas` `(T,)` with `betas[0]` for day 1. `noise` `(T, N, D)`: `noise[t - 1]` belongs to day `t`.

$\beta_t$ is the part lost on day $t$; $s_t = (1 - \beta_1)(1 - \beta_2) \cdots (1 - \beta_t)$, and $s_0 = 1$.

On day $t$ with photos $x$:

1. $e = \text{guess}(x, t)$. The starter's `guess_noise(x, day, T, A, c)` returns `x @ A + day / T * c`.
2. Clean guess:

$$g = \frac{x - \sqrt{1 - s_t} \cdot e}{\sqrt{s_t}}$$

3. Clip every number of $g$ to the range -1 to 1; call it $\hat{g}$.
4. Mean of the photo of day $t - 1$:

$$m = \frac{\sqrt{s_{t-1}} \cdot \beta_t}{1 - s_t} \cdot \hat{g} + \frac{\sqrt{1 - \beta_t} \cdot (1 - s_{t-1})}{1 - s_t} \cdot x$$

5. The photo of day $t - 1$ is $m + \sqrt{\beta_t} \cdot z_t$, $z_t$ the given noise of day $t$. **On day 1 add no noise** (`noise[0]` must not be used).

**Return the photos after day 1's step `(N, D)`, and `wildest` `(T,)`**: `wildest[t - 1]` is the largest absolute value in the clean guess of day `t` over the batch, **before** clipping. Do not change the inputs.
