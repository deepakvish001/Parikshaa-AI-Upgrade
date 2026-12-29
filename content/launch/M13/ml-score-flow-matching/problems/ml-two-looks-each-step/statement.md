Denoise with three samplers from the same start, and count how often each calls the network.

**Write `three_walks(x, sigmas, noise, W, b, c)`.** `x` `(n, d)`, one photo per row; `sigmas` `(m + 1,)` falling, $\sigma_0 > \sigma_1 > \dots > \sigma_m \ge 0$; `noise` `(m, n, d)`, `noise[i]` for the step from `sigmas[i]`. The starter's `look(x, sigma, W, b, c)` takes the whole batch and returns the noise guess $\hat\epsilon$, `(n, d)`. The **score** is

$$s(x, \sigma) = -\frac{\hat\epsilon(x, \sigma)}{\sigma}$$

All three start from the same $x$ at $\sigma_0$.

1. **Shaken walk.** With $g_i = \sigma_i^2 - \sigma_{i+1}^2$ and unit noise $z_i$:

$$x \leftarrow x + g_i \, s(x, \sigma_i) + \sqrt{g_i} \, z_i$$

 If $\sigma_{i+1} = 0$, leave out the noise term.
2. **One look.** Follow the equation below, using the slope at each step's start all the way from $\sigma_i$ to $\sigma_{i+1}$.

$$\frac{dx}{d\sigma} = -\sigma \, s(x, \sigma)$$

3. **Two looks.** Do walk 2's step as a trial, evaluate the slope at the trial point at $\sigma_{i+1}$, then step from the old $x$ with the plain average of both slopes. If $\sigma_{i+1} = 0$, no second look: keep the trial point.

**Return the end points of walks 1, 2 and 3, each `(n, d)`, and a list of three whole numbers**: how many times each calls `look` (one call on the whole batch counts as one). Do not change the inputs.
