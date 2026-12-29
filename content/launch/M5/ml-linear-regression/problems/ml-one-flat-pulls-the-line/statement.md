For every row of a least-squares rent line, find how much the row pulls the line and how badly the line would miss it without that row.

The line has a starting weight and `d` features: $\hat{y}_i = w_0 + \sum_j w_j x_{ij}$, with the weights that make $\sum_i (y_i - \hat{y}_i)^2$ smallest. For row $i$:

- **Pull** (leverage) $h_i$: raise the rent $y_i$ of this row alone by 1 and fit again. $h_i$ is how much the prediction $\hat{y}_i$ of the same row goes up. It is always from 0 to 1.
- **Honest miss** $m_i$: fit the line on all rows **except** row $i$, predict row $i$ with it, and take $m_i = y_i - \text{that prediction}$.

If $h_i$ is above $1 - 10^{-9}$, the other rows cannot decide the line without row $i$. Then the honest miss is `0` by our rule.

**Write `pull_and_miss(X, y)`.** `X` has shape `(n, d)` and no column of ones; `y` has shape `(n,)`. **Return two arrays** of length `n`: the pulls and the honest misses. All rows together always decide the line in exactly one way. Do not change the inputs.

With 12,000 rows there is no time to fit 12,000 lines, and no room for a table of 12,000 by 12,000 numbers.
