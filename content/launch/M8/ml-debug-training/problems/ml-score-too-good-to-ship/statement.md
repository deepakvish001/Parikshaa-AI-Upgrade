**Find the bug** in a k-fold check that reports a much smaller error than the model really has.

`X` `(n, d)`, `y` holds `n` true values, `fold` gives every row a fold number from 0 to `k - 1`. **`cv_error(X, y, fold, k, keep, lam)` should** do this once per fold $g$: rows of fold $g$ are **unseen**, all others are the **known rows**. With $m$ known rows:

**1.** For each column $j$ take the mean $\mu_j$ and standard deviation $\sigma_j$ of the known rows (divide by $m$), and $\bar{y}$, the mean of the known values.

**2.** Pick the `keep` columns with the largest $|r_j|$, where $r_j$ is column $j$'s correlation with the values over the known rows. A column with one single value in all known rows has $r_j = 0$, and if all known values are equal, every $r_j = 0$. Equal $|r_j|$: smaller column first.

**3.** Scale each picked column: $z_j = (x_j - \mu_j) / \sigma_j$, and $z_j = 0$ if it has one single value in the known rows.

**4.** With $Z$ the scaled known rows and $\lambda$ = `lam`, fit ridge:

$$w = (Z^\top Z + \lambda I)^{-1} Z^\top (y - \bar{y})$$

**5.** Guess each unseen row as $\hat{y} = z \cdot w + \bar{y}$, with $z$ made using the same $\mu_j$, $\sigma_j$.

Every row is unseen exactly once. Return the mean of $(\hat{y}_i - y_i)^2$ over all $n$ rows. Do not change the inputs.

**What people see.** The reported error is tiny, but on new data the model is hardly better than the average. Even with `X` filled with pure random numbers the error is small, and more random columns make it look better.

**Find what is wrong and repair `cv_error`.**
