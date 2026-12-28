A lab guesses how much electricity a hostel will use in a month. There are few hostels and many measured columns, so the lab checks its recipe with folds before it ships anything. The check was written by a junior engineer, and you review it.

`X` has shape `(n, d)` and `y` holds the `n` true amounts. `fold` gives every row a fold number from 0 to `k - 1`. **`cv_error(X, y, fold, k, keep, lam)` should** play this game once for each fold $g$: the rows of fold $g$ are hostels that nobody has seen yet, and all other rows are the **known rows**. With $m$ known rows, the recipe is:

**1.** For each column $j$ take the mean $\mu_j$ and the standard deviation $\sigma_j$ of the known rows (dividing by $m$), and $\bar{y}$, the mean of the known amounts.

**2.** Pick the `keep` columns with the largest $|r_j|$. Here $r_j$ is the correlation of column $j$ with the amounts over the known rows. A column with one single value in all known rows has $r_j = 0$, and if all known amounts are equal, every $r_j = 0$. Equal $|r_j|$: the smaller column number first.

**3.** Scale each picked column: $z_j = (x_j - \mu_j) / \sigma_j$, and $z_j = 0$ if the column has one single value in the known rows.

**4.** With $Z$ the scaled known rows and $\lambda$ = `lam`, fit the ridge weights

$$w = (Z^\top Z + \lambda I)^{-1} Z^\top (y - \bar{y})$$

**5.** Guess each unseen row as $\hat{y} = z \cdot w + \bar{y}$, where $z$ is made from its picked columns with the same $\mu_j$ and $\sigma_j$.

In the end every row was unseen exactly once. The function returns the mean of $(\hat{y}_i - y_i)^2$ over all $n$ rows. It does not change its inputs.

**What people see.** The lab reported a tiny error and shipped the model. At new hostels it was hardly better than guessing the average. Then someone filled `X` with pure random numbers that have nothing to do with `y`, and the reported error was still small. The more random columns, the better it looked.

The program runs. **Find what is wrong and repair `cv_error`.**
