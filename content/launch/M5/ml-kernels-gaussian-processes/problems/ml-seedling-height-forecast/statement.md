Predict new seedling heights with kernel ridge regression, choosing the strength $\lambda > 0$ by leave-one-out.

A seedling is a row $x_i$ of `d` measures with height $y_i$. Likeness is $k(a, b) = \exp(-\gamma \|a - b\|^2)$. Let $\bar{y}$ be the mean of all `n` heights. The forecast is

$$f(x) = \bar{y} + \sum_{i} \alpha_i \, k(x, x_i), \qquad (K + \lambda I) \, \alpha = y - \bar{y}$$

where $K_{ij} = k(x_i, x_j)$ and $I$ is the identity matrix.

To choose $\lambda$, leave out each row $i$ in turn: solve the same system with the other `n - 1` rows and forecast $x_i$. The mean $\bar{y}$ is **not** computed again. If no row is left, the forecast is $\bar{y}$. With $f_{-i}(x_i)$ as that forecast,

$$E(\lambda) = \frac{1}{n} \sum_{i} (y_i - f_{-i}(x_i))^2$$

**Write `forecast_heights(X, y, gamma, lams, Q)`.** `X` has shape `(n, d)`, `y` shape `(n,)`, `lams` holds the strengths in rising order, `Q` has shape `(q, d)`. Let $E^*$ be the smallest error. Choose the **largest** $\lambda$ with $E(\lambda) \le E^* (1 + 10^{-9}) + 10^{-9}$. **Return that $\lambda$, its error, and the `q` forecasts** made with it from **all** `n` rows. Do not change the inputs.

Solving a new system for every row and every strength is too slow at the largest sizes.
