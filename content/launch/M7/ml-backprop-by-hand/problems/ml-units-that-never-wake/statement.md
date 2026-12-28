Training has stopped getting better, and Farhan suspects that parts of a layer are asleep. The layer reads a batch `X` of shape `(n, d)`, one row per example. It has the weights `W` of shape `(d, m)` and the bias `b` of shape `(m,)`:

$$Z = X W + b, \quad H = \max(0, Z)$$

The maximum is the ReLU, taken cell by cell. Its slope is 1 where $Z > 0$ and 0 everywhere else, also at exactly 0. The rest of the network sends back `G` of shape `(n, m)`, the gradient of the loss for each cell of `H`.

Three questions:

- **Who sleeps?** Unit `j` is **asleep** if its output `H[r][j]` is 0 on every row `r`.
- **Which weights hear nothing?** Row `r` sends the weight `W[i][j]` the share `X[r][i]` times the slope at `Z[r][j]` times `G[r][j]`. A weight is **untouched** if this share is 0 in every row. If shares that are not 0 add up to 0, the weight is not untouched. Count the untouched weights of the whole layer. Biases do not count.
- **How far from waking?** Suppose only the bias of a sleeping unit is raised, by an amount $a \ge 0$. The unit's **gap** is the largest $a$ with which it still sleeps; any larger rise wakes it on at least one row.

**Write `sleep_report(X, W, b, G)`.** Return three things: the numbers of the sleeping units in rising order (counted from 0), the count of untouched weights, and the gaps of the sleeping units in the same order. The first and the last may be lists or 1-D arrays; they are empty if no unit sleeps.

All numbers are whole multiples of 0.25, so sums and products in `Z` are exact. The program around your function reads the cases and prints the results.
