An old photo is hidden under noise of level $\sigma$. A trained network looks at the noisy photo $x$ and says which unit noise $\hat\epsilon(x, \sigma)$ sits in it. From that we know the slope of the log density of noisy photos, the **score**:

$$s(x, \sigma) = -\frac{\hat\epsilon(x, \sigma)}{\sigma}$$

The noise levels fall: $\sigma_0 > \sigma_1 > \dots > \sigma_m \ge 0$. Three walks start from the same $x$ at level $\sigma_0$ and use the same network.

1. **Shaken walk.** With $g_i = \sigma_i^2 - \sigma_{i+1}^2$ and the given unit noise $z_i$, one step is

$$x \leftarrow x + g_i \, s(x, \sigma_i) + \sqrt{g_i} \, z_i$$

   If $\sigma_{i+1} = 0$, leave the noise term out.
2. **Calm walk, one look.** It follows the noise-free equation below. Each step uses the slope $dx/d\sigma$ at its start for the whole way from $\sigma_i$ to $\sigma_{i+1}$.

$$\frac{dx}{d\sigma} = -\sigma \, s(x, \sigma)$$

3. **Calm walk, two looks.** Take the step of walk 2 as a trial, look again at the trial point at level $\sigma_{i+1}$, then make the real step from the old $x$ with the plain average of the two slopes. If $\sigma_{i+1} = 0$, there is no second look: keep the trial point.

**Write `three_walks(x, sigmas, noise, W, b, c)`.** `x` has shape `(n, d)`, one photo a row; `sigmas` has shape `(m + 1,)`; `noise` has shape `(m, n, d)`, and `noise[i]` belongs to the step from `sigmas[i]`. The starter gives the network `look(x, sigma, W, b, c)`, which takes the whole batch and returns shape `(n, d)`.

Return four things: the end points of walks 1, 2 and 3, each of shape `(n, d)`, and a list of three whole numbers: how many times each walk calls `look`. One call on the whole batch counts as one. Do not change the inputs.
