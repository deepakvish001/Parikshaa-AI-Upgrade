For Gaussian data, jump exactly along the diffusion flow, sample in several jumps, and measure how inconsistent a given network is.

Clean photos are Gaussian in $d$ dimensions with mean $\mu$ and covariance $S$ (symmetric, no negative eigenvalue, maybe singular). Noise level $\sigma$ adds independent noise of variance $\sigma^2$ to every number, giving density $p_\sigma$. A photo flows by

$$\frac{dx}{d\sigma} = -\sigma \, \nabla_x \log p_\sigma(x)$$

The **home** $f(x, \sigma)$ is where the flow from $x$ at level $\sigma$ reaches level $\epsilon > 0$.

**Write `jump_home(mu, S, eps, levels, X, noise, a, W, b)`.** `levels` $\sigma_1 > \sigma_2 > \dots > \sigma_m > \epsilon$, shape `(m,)`; `X` `(n, d)` at level $\sigma_1$; `noise` `(m - 1, n, d)`, with `noise[0]` being $z_2$.

**Return:**

1. `home` `(n, d)`: $f(x, \sigma_1)$ per row.
2. `final` `(n, d)`: start $y = f(x, \sigma_1)$; for $i = 2, \dots, m$ add a multiple of unit noise $z_i$ so the level rises from $\epsilon$ to exactly $\sigma_i$ (independent variances add), then set $y$ to its home.
3. `worst`: the starter's `guess(x, sigma, eps, a, W, b)` takes `(n, d)` and one level, returns `(n, d)`. Evaluate it on each start's exact flow line at $\sigma_1, \dots, \sigma_m$ and $\epsilon$. Return the largest Euclidean distance between **any two** of these `m + 1` guesses on one line, over all starts.

Answers must be exact: a flow followed in small steps is not close enough. Do not change the inputs.
