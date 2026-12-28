A rain office knows the full list of `m` possible daily readings; each place in the list is equally likely, and equal values at different places count separately. The **true variance** $\sigma^2$ is the mean squared gap of this list from its own mean (divisor `m`).

A new gauge will see only `n` days. Each day it draws one reading from the list, independently, with repeats allowed: $X_1, \dots, X_n$. It adds up the squared gaps from the mean of those `n` readings and divides by some positive number $c$:

$$S = \sum_{i=1}^{n} (X_i - \bar{X})^2, \qquad V_c = \frac{S}{c}$$

People argue whether $c$ should be `n` or `n - 1`. The office wants the $c$ with the smallest mean squared error, where $c$ may be any positive real number:

$$\text{error}(c) = \mathbb{E}\left[(V_c - \sigma^2)^2\right]$$

**Write `best_divisor(values, n)`.** `values` is a 1-D float array of length `m`. Return four numbers for the best $c$: $c$ itself; the bias $\mathbb{E}[V_c] - \sigma^2$; the variance of $V_c$; and the error. The expected values are over all possible draws and must be exact, not simulated. If all values in the list are equal, every $c$ is perfect: return `n - 1`, 0, 0, 0. Do not change the inputs.
