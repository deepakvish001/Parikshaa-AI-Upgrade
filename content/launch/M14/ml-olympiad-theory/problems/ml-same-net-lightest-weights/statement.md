Rescale each hidden unit of a network (keeping its outputs the same) to make its weights as small as possible.

**Write `lightest_units(W, b, V, p)`.** `W` `(h, d)`, `b` and `p` `(h,)`, `V` `(k, h)`: `d` inputs, `h` hidden units, `k` outputs. `p[j]` is 1, 2 or 3:

$$z_j = \sum_i W_{ji} x_i + b_j, \quad u_j = \max(0, z_j)^{p_j}, \quad y_o = \sum_j V_{oj} u_j$$

For any unit `j` and $s > 0$ you may multiply row `j` of `W` and `b[j]` by $s$, if you multiply column `j` of `V` by the one number that keeps every output `y` the same for every `x`. Each unit has its own $s$.

The weight of a net is the sum of squares of **all** entries of `W`, `b`, `V`; each entry belongs to one unit, so it is a sum of `h` parts.

**Return an array of length `h`**: the smallest value each unit's part can be brought to. If a value is approached but not reached, return it. Do not change the inputs.
