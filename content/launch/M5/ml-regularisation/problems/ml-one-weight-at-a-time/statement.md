Minimise the Lasso cost by setting one weight at a time to its best value.

$$C(w) = \frac{1}{2n} \|y - Xw\|^2 + \lambda \sum_{j=1}^{d} |w_j|$$

Here $w$ holds the $d$ weights, one per column of $X$, $y$ the $n$ targets, $\lambda$ is `lam`, and $\|v\|^2$ is the sum of squares. The columns of $X$ may overlap in any way.

One **sweep** goes through the weights in order $1, 2, \dots, d$. Each weight is put at the value that makes $C(w)$ smallest while all others stay as they are **now**, with the changes already made in this sweep. If a column is all zeros, its weight becomes 0.

**Write `tune_weights(X, y, lam, start, sweeps)`.** `X` has shape `(n, d)`, `y` shape `(n,)`, `start` shape `(d,)` with the first weights. Do exactly `sweeps` sweeps, without stopping early. **Return the final weights**, shape `(d,)`, **and an array of shape `(sweeps,)`** with $C(w)$ after each sweep. Do not change the inputs.

There can be 200,000 single updates, each on 1,000 rows, so an update must be cheap: use arrays, not a Python loop over rows.
