A trained model can look at a spoiled photo and guess the noise in it. To restore the photo we go back one day at a time, from day `T` to day 1. On each day we ask the model, take a small step and shake the photo a little, so that the steps do not all end in one dull average.

The part of the strength lost on day $t$ is $\beta_t$. The share left after day $t$ is $s_t = (1 - \beta_1)(1 - \beta_2) \cdots (1 - \beta_t)$, and $s_0 = 1$.

On day $t$, with the photos $x$ of that day:

1. The model guesses the noise: $e = \text{guess}(x, t)$.
2. The **clean guess** is what the photo would be without that noise:

$$g = \frac{x - \sqrt{1 - s_t} \cdot e}{\sqrt{s_t}}$$

3. A clean photo only has numbers from -1 to 1. Every number of $g$ below -1 becomes -1, every one above 1 becomes 1. Call the result $\hat{g}$.
4. The middle of the photo of day $t - 1$ is a mix of the clipped clean guess and the photo itself:

$$m = \frac{\sqrt{s_{t-1}} \cdot \beta_t}{1 - s_t} \cdot \hat{g} + \frac{\sqrt{1 - \beta_t} \cdot (1 - s_{t-1})}{1 - s_t} \cdot x$$

5. The photo of day $t - 1$ is $m + \sqrt{\beta_t} \cdot z_t$, where $z_t$ is the given fresh noise of day $t$. **On day 1 no noise is added.**

The model is a small one, ready in the starter: `guess_noise(x, day, T, A, c)` returns `x @ A + day / T * c`.

**Write `walk_back(x, A, c, betas, noise)`.** `x` has shape `(N, D)`: `N` photos of `D` numbers on day `T`. `A` has shape `(D, D)`, `c` shape `(D,)` and `betas` shape `(T,)`, with `betas[0]` for day 1. `noise` has shape `(T, N, D)`, and `noise[t - 1]` belongs to day `t`; `noise[0]` is there but must not be used. Return two arrays: the photos after the step of day 1, shape `(N, D)`, and `wildest`, shape `(T,)`, where `wildest[t - 1]` is the largest absolute value in the clean guess of day `t` over the whole batch, **before** clipping. Do not change the inputs.
