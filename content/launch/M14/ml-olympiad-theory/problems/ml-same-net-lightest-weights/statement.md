A net has `d` inputs, one hidden layer of `h` units and `k` outputs. Unit `j` has its own whole number `p[j]` (1, 2 or 3): it is a ReLU raised to that power.

$$z_j = \sum_i W_{ji} x_i + b_j, \quad u_j = \max(0, z_j)^{p_j}, \quad y_o = \sum_j V_{oj} u_j$$

For any unit `j` and any number $s > 0$ you may multiply row `j` of `W` and also `b[j]` by $s$, if you then multiply column `j` of `V` by the one number that leaves every output `y` unchanged for every input `x`. Each unit may get its own $s$.

The weight of a net is the sum of the squares of **all** entries of `W`, `b` and `V`. Every one of these entries belongs to exactly one unit, so the weight is a sum of `h` parts.

**Write `lightest_units(W, b, V, p)`.** `W` has shape `(h, d)`, `b` and `p` have shape `(h,)`, `V` has shape `(k, h)`. Return an array of length `h`: for each unit, the smallest value its part can be brought to. If a part can come as close as you like to a value without reaching it, return that value. Do not change the inputs.
