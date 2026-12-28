Many models draw random numbers that move together. They keep a symmetric positive definite table $A$ of shape `(n, n)` and split it as

$$A = L L^\top$$

where $L$ is lower triangular (0 above the diagonal) with a diagonal above 0. There is exactly one such $L$. The rest of the model uses $L$, and it reports how much it cares about each cell of $L$: a table $W$. So the value we watch is

$$f(A) = \sum_{i \ge j} W_{ij} \, L_{ij}$$

Only the cells of `W` on and below the diagonal count. The cells above it hold leftovers of an earlier step: ignore them.

Now we need the slope of $f$ for the table $A$ itself. $A$ must stay symmetric, so it may move only by symmetric tables $D$. The slope is the one **symmetric** table $S$ for which

$$f(A + \epsilon D) = f(A) + \epsilon \sum_{i,j} S_{ij} D_{ij} + (\text{terms with } \epsilon^2 \text{ and higher})$$

for every symmetric $D$. The sum goes over all `n * n` cells, so a cell off the diagonal and its mirror cell each carry half of their common effect.

**Write `value_and_slope(A, W)`.** Return the number $f(A)$ and the table $S$, a float array of shape `(n, n)`. Do not change the inputs. `n` goes up to 200: there are 20100 ways to nudge $A$, so making $L$ again for each of them is too slow. NumPy is available, SciPy is not.
