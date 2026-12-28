A tailoring street sews `n` kinds of clothes. The table `A` tells how orders bring new orders: one order of kind `j` this season brings `A[i][j]` orders of kind `i` next season. A negative number means that kind `j` takes orders away from kind `i`. The list `x` holds the orders of season 0, so after `k` seasons the street has

$$x_k = A^k x$$

For a large `k` these numbers are far too big, or far too small, for a float. So the street wants two things instead: how big the season is, as a natural log, and its shape.

$$s_k = \ln \max_i |x_k[i]| \qquad y_k = \frac{x_k}{\max_i |x_k[i]|}$$

**Write `far_seasons(A, x, ks)`.** `A` is an `(n, n)` float array, `x` has `n` numbers and `ks` is an integer array with `q` season numbers. Return two arrays: the `q` values $s_k$, and a `(q, n)` table whose rows are the shapes $y_k$. The signs of $y_k$ are the signs of $x_k$.

What the tests promise: `A` has `n` different real eigenvalues, one of them is the largest in size, all others have at most 0.9 times its size, and `x` has a clear part along the eigenvector of that one. `A` need not be symmetric. An eigenvalue may be negative or 0, and `k` may be 0.
