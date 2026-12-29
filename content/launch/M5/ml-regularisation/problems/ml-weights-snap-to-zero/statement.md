Find the best Lasso weights when the columns are **orthogonal** (for every two different columns of $X$ the sum of products is 0; their lengths may differ).

$$C(w) = \frac{1}{2} \|y - Xw\|^2 + \lambda \sum_{j=1}^{d} |w_j|$$

$X$ has a row per student and a column per cause, $y$ holds the marks, $\|v\|^2$ is the sum of squares, and $\lambda$ is the price of one unit of weight. The price is on the **size** $|w_j|$, not its square, so some weights of the best answer are exactly 0.

**Write `snap_weights(X, y, lam)`.** `X` has shape `(n, d)`, `y` shape `(n,)`, both floats, and `lam` is 0 or more. No column of `X` is all zeros. **Return the best `w`**, shape `(d,)`. A weight that should be 0 must be 0, not a small number. Do not change the inputs.
