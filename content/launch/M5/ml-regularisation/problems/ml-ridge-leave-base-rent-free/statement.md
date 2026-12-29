Fit ridge regression where the **base rent** `b` pays no penalty but the feature rates do.

For $n$ rooms with feature rows $x_i$ and rents $y_i$, find the numbers that make this sum smallest:

$$J(b, w) = \sum_{i=1}^{n} (y_i - b - x_i \cdot w)^2 + \lambda \sum_{j=1}^{d} w_j^2$$

Here $w$ holds the $d$ rates and $\lambda$ is the penalty. The first part is a **sum**, not a mean, and $b$ is not in the second part.

**Write `rent_line(X, y, lam)`.** `X` is a float array of shape `(n, d)`, `y` has shape `(n,)`, `lam` is positive. **Return `b`** (one number) **and `w`** (shape `(d,)`). Because `lam` is positive there is exactly one best answer, even with fewer rooms than features. Do not change the inputs.
