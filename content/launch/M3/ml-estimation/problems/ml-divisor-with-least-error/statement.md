Find the divisor `c` that gives the variance estimator the smallest mean squared error.

`values` is a full list of `m` readings, each place equally likely. Its **true variance** $\sigma^2$ is the mean squared gap from its mean (divisor `m`). `n` readings $X_1, \dots, X_n$ are drawn independently with repeats:

$$S = \sum_{i=1}^{n} (X_i - \bar{X})^2, \qquad V_c = \frac{S}{c}$$

Find the positive real $c$ with the smallest

$$\text{error}(c) = \mathbb{E}\left[(V_c - \sigma^2)^2\right]$$

**Write `best_divisor(values, n)`.** `values` is a 1-D float array of length `m`.

**Return four numbers:** $c$; the bias $\mathbb{E}[V_c] - \sigma^2$; the variance of $V_c$; and the error. Expectations are over all draws, exact, not simulated. If all values are equal, every $c$ is perfect: return `n - 1`, 0, 0, 0. Do not change the inputs.
