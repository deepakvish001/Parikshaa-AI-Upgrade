The phone app of a parcel company runs one layer with weights $W$ of shape `(m, n)`. For an input row $x$ of `n` numbers it gives `m` outputs, $y_i = \sum_j W_{ij} x_j$. To save battery, only `keep` of the $m \cdot n$ weights may stay; the others become `0`.

Which ones stay:

1. In every row the `r` weights with the largest **absolute value** are safe. In a tie the smaller column is safe.
2. Of all weights that are not safe, the ones with the largest absolute value also stay, until `keep` weights stay in all. In a tie the smaller row goes first, then the smaller column.

**Write `lighten(W, keep, r, X)`.** `W` is a float array of shape `(m, n)` and `X` a float array of shape `(b, n)`, one input a row. Return three things:

- the new weights, a new array of shape `(m, n)`;
- the multiplications saved over all of `X`: every weight that does not stay saves one for each input row. A weight that stays costs its multiplication even if its value is `0`;
- the loss, the mean of $(y_i - y'_i)^2$ over all $b \cdot m$ outputs, where $y'$ are the outputs with the new weights.

Do not change the inputs. A layer can have 400 by 400 weights and 500 input rows; going over all those products in a plain Python loop is too slow.

The program around your function reads the cases and prints the results.
