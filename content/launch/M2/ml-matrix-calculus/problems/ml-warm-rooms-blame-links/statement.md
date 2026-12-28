An old building has `n` rooms. The table $A$ of shape `(n, n)` says how heat leaks between them: when the rooms have the temperatures $x$, the heaters must give the heat $A x$. So for a day with the heat $b$ the temperatures are the $x$ that solves $A x = b$.

There are `m` days. Day $k$ has its own heat $b_k$ and its own importance $c_k$, one number for each room. The score adds up everything:

$$J = \sum_{k=1}^{m} c_k \cdot x_k, \qquad A x_k = b_k$$

The table $A$ is the same on all days. The owner asks: if one cell of $A$ or one heater changes a little, how does $J$ change?

**Write `score_and_slopes(A, B, C)`.** `B` and `C` have shape `(m, n)`: row $k$ is $b_k$ and $c_k$. Return three things:

- the number $J$;
- an array `GA` of shape `(n, n)` with $\partial J / \partial A_{ij}$, all cells of $A$ being separate variables;
- an array `GB` of shape `(m, n)` with $\partial J / \partial B_{kj}$.

$A$ always has an inverse, but it need not be symmetric and its diagonal may hold zeros. Do not change the inputs. With 180 rooms, solving the building again for each of the 32400 cells of $A$ is too slow.
