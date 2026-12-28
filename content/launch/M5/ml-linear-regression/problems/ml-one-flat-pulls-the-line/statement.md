A housing society fits a rent line to its flats. One flat is far bigger than all the others. The line runs close to it, so its error looks small. But is the line good there, or did that flat pull the line to itself?

The line is ordinary least squares with a starting weight and `d` features: $\hat{y}_i = w_0 + \sum_j w_j x_{ij}$, with the weights that make $\sum_i (y_i - \hat{y}_i)^2$ smallest. Here $x_{ij}$ is feature $j$ of row $i$, $w_j$ its weight, $y_i$ the rent of the row and $\hat{y}_i$ the prediction. For every row $i$ find two numbers.

- **Pull** $h_i$: raise the rent $y_i$ of this row alone by 1 and fit again. $h_i$ is how much the prediction $\hat{y}_i$ of the same row goes up. It is always from 0 to 1.
- **Honest miss** $m_i$: fit the line on all rows **except** row $i$, predict row $i$ with it, and take $m_i = y_i - \text{that prediction}$.

If $h_i$ is above $1 - 10^{-9}$, the other rows cannot decide the line without row $i$. Then the honest miss is `0` by our rule.

**Write `pull_and_miss(X, y)`.** `X` has shape `(n, d)` and has no column of ones; `y` has shape `(n,)`. Return two arrays of length `n`: the pulls and the honest misses. All rows together always decide the line in exactly one way. Do not change the inputs.

With 12,000 rows there is no time to fit 12,000 lines, and no room for a table of 12,000 by 12,000 numbers.
