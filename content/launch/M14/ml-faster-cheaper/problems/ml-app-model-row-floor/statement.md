Prune a weight matrix to `keep` weights while keeping at least `r` in every row, and measure the effect.

**Write `lighten(W, keep, r, X)`.** `W` is a float array `(m, n)`, `X` `(b, n)`, one input per row; the output is $y_i = \sum_j W_{ij} x_j$.

Which weights stay:

1. In every row the `r` largest in **absolute value** are safe (tie: smaller column).
2. Of the rest, the largest in absolute value also stay until `keep` stay in all (tie: smaller row, then smaller column).

Others become `0`.

**Return three things:**

- the new weights, a new `(m, n)` array;
- the multiplications saved over all of `X`: each removed weight saves one per input row (a kept weight costs even if its value is `0`);
- the loss: the mean of $(y_i - y'_i)^2$ over all $b \cdot m$ outputs, $y'$ with the new weights.

Do not change the inputs. A layer can have 400 by 400 weights and 500 input rows; a plain Python loop over all products is too slow.
