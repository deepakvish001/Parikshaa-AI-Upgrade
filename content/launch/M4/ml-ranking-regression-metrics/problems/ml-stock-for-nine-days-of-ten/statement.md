Judge stock levels set for different **targets**: the target $\tau$ (tau), between 0 and 1, is the share of days a level should be enough for.

For a day with true sale $y$ and stock level $f$, the loss at target $\tau$ is

$$L_\tau(y, f) = \tau \cdot (y - f) \quad \text{if } y \ge f$$

$$L_\tau(y, f) = (1 - \tau) \cdot (f - y) \quad \text{if } y < f$$

**Write `stock_report(truth, levels, taus)`.** `truth` holds the sales of `n` days, shape `(n,)`. `levels` has shape `(n, q)`: one row a day, one column a target. `taus` holds the `q` targets of the columns, all different, in **any order**. **Return three things:**

- the mean loss of each column, shape `(q,)`;
- the share of days on which each column was enough, shape `(q,)`: the level is **at least** the sale;
- the number of **days that contradict themselves**: somewhere in the row a higher target has a strictly smaller level than a lower target. A day counts once, however often this happens in it.

Do not change the inputs.
