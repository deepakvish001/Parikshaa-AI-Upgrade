Return the average Gaussian log density of the rows and its gradient with respect to the covariance `S`.

`X` holds `n` mornings of `d` readings. The mean $\mu$ is given. $S$, `(d, d)`, is the covariance: symmetric positive definite, with determinant $|S| > 0$. The fit is

$$F(S) = -\frac{1}{2}\left( d \log(2\pi) + \log |S| + \frac{1}{n} \sum_{i=1}^{n} (x_i - \mu)^\top S^{-1} (x_i - \mu) \right)$$

(natural log).

**Write `fit_and_slope(X, mu, S)`.** `X` `(n, d)`, `mu` `(d,)`, `S` `(d, d)`.

**Return two things:**

- the number $F(S)$;
- an array `G` of shape `(d, d)` with $G_{ij} = \partial F / \partial S_{ij}$, treating all `d * d` cells as separate variables: when $S_{ij}$ moves, $S_{ji}$ stays.

Use the given `mu`, not the row average. Diagonal cells of `S` range from 0.000001 to 100000, with `d` up to 100, and the answer must still be right. Do not change the inputs.
