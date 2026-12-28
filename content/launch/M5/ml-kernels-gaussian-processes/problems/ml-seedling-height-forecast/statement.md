A nursery knows `n` seedlings: a row $x_i$ of `d` measures (light, water, ...) and the height $y_i$ after a month. It wants the height of `q` new seedlings. Likeness is $k(a, b) = \exp(-\gamma \|a - b\|^2)$, with $\|a - b\|^2$ the sum of squared differences.

Let $\bar{y}$ be the mean of all `n` heights. For a strength $\lambda > 0$ the forecast is

$$f(x) = \bar{y} + \sum_{i} \alpha_i \, k(x, x_i), \qquad (K + \lambda I) \, \alpha = y - \bar{y}$$

where $K_{ij} = k(x_i, x_j)$ and $I$ is the identity matrix.

To choose $\lambda$ every row is tested once. For row $i$, leave it out: solve the same system for $\alpha$ with the other `n - 1` rows, and forecast $x_i$. The mean $\bar{y}$ is **not** computed again; it stays the mean of all `n` heights. If no row is left, the forecast is $\bar{y}$. With $f_{-i}(x_i)$ as that forecast, the error of $\lambda$ is

$$E(\lambda) = \frac{1}{n} \sum_{i} (y_i - f_{-i}(x_i))^2$$

**Write `forecast_heights(X, y, gamma, lams, Q)`.** `X` has shape `(n, d)`, `y` shape `(n,)`, `lams` holds the strengths in rising order, `Q` has shape `(q, d)`. Let $E^*$ be the smallest error. Choose the **largest** $\lambda$ with $E(\lambda) \le E^* (1 + 10^{-9}) + 10^{-9}$. Return that $\lambda$, its error, and the `q` forecasts made with it from **all** `n` rows. Do not change the inputs.

Solving a new system for every row and every strength is too slow at the largest sizes.
