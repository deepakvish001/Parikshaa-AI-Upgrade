Repair `strongest_tunes(S, k)` so that it returns the `k` strongest eigenvectors of a symmetric table.

A **tune** is an eigenvector of `S`. They are ordered by the **size** of their eigenvalue, largest first; an eigenvalue may be negative. For each tune the function returns:

- `number`: the eigenvalue, with its sign;
- `tune`: the eigenvector with length 1; its first entry larger than 0.001 in size is positive;
- `left`: the sum of the squares of all entries of the table after this tune and all earlier ones are taken out.

With eigenvalues $\lambda_1, \lambda_2, \dots$ in that order, after `j` tunes

$$\text{left}_j = \lambda_{j+1}^2 + \lambda_{j+2}^2 + \dots + \lambda_n^2$$

The program finds one tune, takes it out of the table and looks again. But: the first number and tune are always right; from the second on they are mostly wrong; `left` is wrong from the start and often even grows; and after the call the caller's `S` has changed.

**Repair `strongest_tunes(S, k)`.** `S` is an `(n, n)` float array.

**Return the `k` numbers, a `(k, n)` table with one tune per row, and the `k` values of `left`.**

- The helpers `loudest` and `tidy` are correct.
- If `S` is changed, the program prints `the inputs were changed`.
- You may repair it any way, `np.linalg.eigh` included.

The tests promise: each of the first `k` numbers is at least 0.0005 times the first in size, and the number after it is at most 0.9 times its size.
