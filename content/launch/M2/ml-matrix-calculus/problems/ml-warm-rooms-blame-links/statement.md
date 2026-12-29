Return a weighted sum of the solutions of $A x_k = b_k$ and its gradients with respect to `A` and `B`.

An `n` × `n` table $A$ says how heat leaks between `n` rooms: temperatures $x$ need heat $A x$. There are `m` days, each with its heat $b_k$ and weights $c_k$. The score is

$$J = \sum_{k=1}^{m} c_k \cdot x_k, \qquad A x_k = b_k$$

with the same $A$ every day.

**Write `score_and_slopes(A, B, C)`.** `B`, `C` have shape `(m, n)`: row $k$ is $b_k$ and $c_k$.

**Return three things:**

- the number $J$;
- `GA`, `(n, n)`: $\partial J / \partial A_{ij}$, all cells separate variables;
- `GB`, `(m, n)`: $\partial J / \partial B_{kj}$.

$A$ always has an inverse, but need not be symmetric and its diagonal may hold zeros. Do not change the inputs. With 180 rooms, solving again for each of the 32400 cells of $A$ is too slow.
