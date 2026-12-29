Report which units of a ReLU layer are asleep on a batch, how many weights get no gradient, and how far each sleeper is from waking.

`X` `(n, d)`, `W` `(d, m)`, `b` `(m,)`:

$$Z = X W + b, \quad H = \max(0, Z)$$

The slope is 1 where $Z > 0$, else 0, also at exactly 0. `G` `(n, m)` is the gradient of the loss for each cell of `H`.

- Unit `j` is **asleep** if `H[r][j]` is 0 on every row `r`.
- Row `r` sends weight `W[i][j]` the share `X[r][i]` times the slope at `Z[r][j]` times `G[r][j]`. A weight is **untouched** if this share is 0 in every row (shares that are not 0 but add up to 0 do not count). Count untouched weights of the layer; biases do not count.
- A sleeping unit's **gap** is the largest $a \ge 0$ by which only its bias can be raised while it still sleeps.

**Write `sleep_report(X, W, b, G)`.** **Return three things:** the sleeping units in rising order (from 0), the count of untouched weights, and the gaps of the sleeping units in the same order. The first and last may be lists or 1-D arrays, empty if no unit sleeps.

All numbers are whole multiples of 0.25, so sums and products in `Z` are exact.
