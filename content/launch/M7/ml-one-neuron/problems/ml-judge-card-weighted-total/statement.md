Compute the output of one neuron, a weighted sum plus a bias, for every row of marks.

For one row with marks $x_1, \dots, x_d$:

$$z = w_1 x_1 + w_2 x_2 + \dots + w_d x_d + b$$

Here $d$ is how many marks a row has, $w_j$ is the **weight** of mark number $j$ (it can be negative), $b$ is the **bias** and $z$ is the total.

**Write `card_totals(X, w, b)`.** `X` is an array of whole numbers with shape `(n, d)`, one row for each card. `w` is a float array with shape `(d,)` and `b` is a float.

**Return** an array of shape `(n,)`: the total of each card, in the order of the rows.
