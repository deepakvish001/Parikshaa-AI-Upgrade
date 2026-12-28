A dairy booth in Mysuru does not want one guess of tomorrow's sale. It wants several stock levels: one that is enough on half of the days, one that is enough on nine days of ten, and so on. The share of days a level should be enough for is its **target** $\tau$ (tau), a number between 0 and 1.

For a day with true sale $y$ and stock level $f$, the loss at target $\tau$ is

$$L_\tau(y, f) = \tau \cdot (y - f) \quad \text{if } y \ge f$$

$$L_\tau(y, f) = (1 - \tau) \cdot (f - y) \quad \text{if } y < f$$

So with a high target, running out hurts more than milk left over.

**Write `stock_report(truth, levels, taus)`.** `truth` holds the sales of `n` days, shape `(n,)`. `levels` has shape `(n, q)`: one row a day, one column a target. `taus` holds the `q` targets of the columns. They are all different, but they come in **any order**. Return three things:

- the mean loss of each column, shape `(q,)`;
- the share of days on which each column was enough, shape `(q,)`: the level is **at least** the sale;
- the number of **days that contradict themselves**: somewhere in the row a higher target has a strictly smaller level than a lower target. A day counts once, however often this happens in it.

Do not change the inputs. The program around your function reads the cases and prints the results.
