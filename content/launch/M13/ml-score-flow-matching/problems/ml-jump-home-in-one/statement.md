Clean photos are rows of $d$ numbers from a Gaussian with mean $\mu$ and covariance $S$. $S$ is symmetric with no negative eigenvalue, but it may be singular. Ink of level $\sigma$ adds independent Gaussian noise of variance $\sigma^2$ to every number. Let $p_\sigma$ be the density of the photos at level $\sigma$. While the ink clears, a photo $x$ flows along

$$\frac{dx}{d\sigma} = -\sigma \, \nabla_x \log p_\sigma(x)$$

Follow this flow from the point $x$ at level $\sigma$ down to a small level $\epsilon > 0$. The place where it arrives is the **home** $f(x, \sigma)$ of $x$. All points of one flow line have the same home.

You get levels $\sigma_1 > \sigma_2 > \dots > \sigma_m > \epsilon$ and `n` starting photos `X` at level $\sigma_1$. Find three things.

1. **`home`**: $f(x, \sigma_1)$ for every row $x$ of `X`.
2. **`final`**: the result of jumping again and again. Begin with $y = f(x, \sigma_1)$. Then for $i = 2, \dots, m$: add fresh noise to $y$ so that its level rises from $\epsilon$ to exactly $\sigma_i$, and set $y$ to the home of the point you get. The fresh noise is a multiple of the given unit noise $z_i$. Independent noises add their variances.
3. **`worst`**: a cheap network tries to guess homes. The starter gives it as `guess(x, sigma, eps, a, W, b)`; it takes `x` of shape `(n, d)` and one level `sigma`, and returns shape `(n, d)`. The number `a`, the matrix `W` and the vector `b` belong to the network. Take the exact flow line of each start, at the levels $\sigma_1, \dots, \sigma_m$ and $\epsilon$. On one line all `m + 1` guesses should be equal. Return the largest Euclidean distance between **any two** guesses of the same line, over all starts.

**Write `jump_home(mu, S, eps, levels, X, noise, a, W, b)`.** `levels` has shape `(m,)`, `X` has shape `(n, d)`, `noise` has shape `(m - 1, n, d)`, and `noise[0]` is $z_2$. Return `home`, `final`, both of shape `(n, d)`, and the number `worst`.

The answer must be exact: a flow followed in small steps is not close enough. Do not change the inputs.
