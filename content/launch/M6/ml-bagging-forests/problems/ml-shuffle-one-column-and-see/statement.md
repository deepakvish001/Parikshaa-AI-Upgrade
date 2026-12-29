Measure how much a trained forest leans on each column: mix up one column among the rows, leave the others, and see how much the error grows. The forest is never trained again.

The prediction $\hat{y}_i$ is the mean of the trees, and the error is

$$E(X) = \frac{1}{n} \sum_{i=1}^{n} (\hat{y}_i - y_i)^2$$

There are `R` repeats. In repeat `r`, row `i` of the mixed column takes the value the column had in row `perms[r][i]`. The same order is used for every column, one column at a time. The worth of column `j` is

$$w_j = \frac{1}{R} \sum_{r=1}^{R} \left( E(X^{(j,r)}) - E(X) \right)$$

where $X^{(j,r)}$ has only column `j` mixed by order `r`. A worth may be 0 or below 0.

**Write `column_worth(forest, X, y, perms)`.** `X` has shape `(n, d)`, `y` shape `(n,)`, `perms` shape `(R, n)`, rows from 0. **Return the `d` worths** as a 1-D array. Do not change the inputs.

`predict(forest, X)` is ready in the starter: it returns the mean of the trees for each row. Each tree is a tuple of arrays `(feature, threshold, left, right, value)`. Node 0 is the root, a leaf has `left = right = -1` (feature `-1`, threshold `0`), and a row goes left when `x[feature] <= threshold`.
