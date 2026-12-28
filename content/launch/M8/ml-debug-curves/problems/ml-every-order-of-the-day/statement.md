A bus depot guesses the wear of a tyre (in mm) from its road distance. The model is $\hat{y} = s \cdot x + c$, with a slope $s$ and a bias $c$. It is trained for one epoch, one row at a time: every row is used exactly once. Two people trained it on the same rows from the same start and got different models, because the rows came in another order. The depot wants to know how much of a difference the order alone can make.

One step on the row $(x, y)$ works out the miss $e = s \cdot x + c - y$ with the weights as they are, and then changes both:

$$s \leftarrow s - 2 \cdot \text{lr} \cdot e \cdot x, \qquad c \leftarrow c - 2 \cdot \text{lr} \cdot e$$

All $n!$ orders of the $n$ rows are equally likely; two rows with the same numbers are still two rows. Let $s$ and $c$ be the weights **after the last row**.

**`order_stats(X, Y, s0, c0, lr, q)` should** return three numbers, all exact over all $n!$ orders and not estimated from a few of them:

- the mean of the final $s$;
- the mean of the final $c$;
- the **variance** of the final guess $\hat{y} = s \cdot q + c$ at the distance `q`: the mean of its squared distance from its own mean (divide by $n!$, not by $n! - 1$).

`X` and `Y` are 1-D arrays of length $n$; every order starts from the weights `s0`, `c0`. `step_maps` is right and stays as it is: with a third number that is always 1, it writes the step on row $i$ as a $3 \times 3$ matrix $M_i$ with $(s, c, 1)^\top \leftarrow M_i \, (s, c, 1)^\top$. Do not change the inputs.

**What people see.** Both means are always right: someone tried every order for 7 rows and got the same. The variance is right for one row and for two rows. From three rows on it comes out too small, and with many rows often more than half of it is missing.

The program runs. **Find what is wrong and repair `order_stats`.**
