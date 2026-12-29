**Find the bug** in code that gives the mean and variance of one epoch of SGD over every possible row order.

The model is $\hat{y} = s \cdot x + c$. One epoch uses each of the $n$ rows once, one at a time. A step on row $(x, y)$ finds $e = s \cdot x + c - y$ with the current weights, then changes both:

$$s \leftarrow s - 2 \cdot \text{lr} \cdot e \cdot x, \qquad c \leftarrow c - 2 \cdot \text{lr} \cdot e$$

All $n!$ orders are equally likely; two rows with the same numbers are still two rows. Let $s$, $c$ be the weights **after the last row**.

**`order_stats(X, Y, s0, c0, lr, q)` should** return three numbers, exact over all $n!$ orders, not estimated:

- the mean of the final $s$;
- the mean of the final $c$;
- the **variance** of the final guess $\hat{y} = s \cdot q + c$ at `q`: the mean squared distance from its own mean (divide by $n!$, not by $n! - 1$).

`X`, `Y` are 1-D arrays of length $n$; every order starts from `s0`, `c0`. `step_maps` is right: with a third number that is always 1, it writes the step on row $i$ as a $3 \times 3$ matrix $M_i$ with $(s, c, 1)^\top \leftarrow M_i \, (s, c, 1)^\top$. Do not change the inputs.

**What people see.** Both means are always right: they match trying every order for 7 rows. The variance is right for one row and for two rows. From three rows on it is too small, often more than half missing with many rows.

**Find what is wrong and repair `order_stats`.**
