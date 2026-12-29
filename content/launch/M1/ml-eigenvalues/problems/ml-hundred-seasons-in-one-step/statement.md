For each season number `k`, give the size (as a log) and the shape of $x_k = A^k x$.

There are `n` kinds of clothes. One order of kind `j` this season brings `A[i][j]` orders of kind `i` next season; a negative value takes orders away. `x` holds the orders of season 0, so after `k` seasons

$$x_k = A^k x$$

For large `k` these numbers do not fit in a float. So return

$$s_k = \ln \max_i |x_k[i]| \qquad y_k = \frac{x_k}{\max_i |x_k[i]|}$$

**Write `far_seasons(A, x, ks)`.** `A` is an `(n, n)` float array, `x` has `n` numbers and `ks` is an integer array with `q` season numbers.

**Return two arrays:** the `q` values $s_k$, and a `(q, n)` table whose rows are the shapes $y_k$. The signs of $y_k$ are the signs of $x_k$.

The tests promise:

- `A` has `n` different real eigenvalues; one is the largest in size, and all others have at most 0.9 times its size.
- `x` has a clear part along the eigenvector of that one.
- `A` need not be symmetric. An eigenvalue may be negative or 0, and `k` may be 0.
