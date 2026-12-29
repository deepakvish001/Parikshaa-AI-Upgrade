Return $\text{tr}(A X B X^\top C)$ and its gradient with respect to `X`, without building the big matrix.

With `m` shops the grid is

$$G = A \, X \, B \, X^\top C$$

The **trace** is the sum of the diagonal.

**Write `trace_and_slope(A, X, B, C)`.** Shapes: `A` `(m, n)`, `X` `(n, p)`, `B` `(p, p)`, `C` `(n, m)`. None need be symmetric.

**Return two things:**

- the number $\text{tr}(A X B X^\top C)$;
- an array of shape `(n, p)` whose entry $(i, j)$ is the derivative with respect to $X_{ij}$.

There can be 20000 shops, so `G` would have 400 million entries, more than your memory. `n` and `p` are small. Do not change the inputs. The surrounding program reads the cases and prints the results.
