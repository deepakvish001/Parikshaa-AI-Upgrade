A studio has `n` microphones. The symmetric table `S` tells how strongly each pair of them hears the same thing. The sound engineer wants its `k` strongest **tunes**: eigenvectors of `S`, in the order of the **size** of their eigenvalue, the largest first. An eigenvalue may be negative.

For each tune the program returns

- `number`: the eigenvalue, with its sign
- `tune`: the eigenvector with length 1. Its first entry that is larger than 0.001 in size is positive
- `left`: how much of the table is left when this tune and all tunes before it are taken out. That is the sum of the squares of all entries of what remains

If the eigenvalues are $\lambda_1, \lambda_2, \dots$ in that order, then after `j` tunes

$$\text{left}_j = \lambda_{j+1}^2 + \lambda_{j+2}^2 + \dots + \lambda_n^2$$

The program finds one tune, takes it out of the table and looks again. It is ready, but the engineer sends it back:

- "The first number and the first tune are right every time."
- "From the second on they are mostly wrong, and `left` is wrong from the start. Often it even grows."
- "After the call my own table `S` is not what it was."

**Repair `strongest_tunes(S, k)`.** `S` is an `(n, n)` float array. Return the `k` numbers, a `(k, n)` table with one tune in each row, and the `k` values of `left`. The two helpers above it, `loudest` and `tidy`, are correct. If `S` is changed, the program prints `the inputs were changed`. How you repair it is up to you: a ready call such as `np.linalg.eigh` is allowed too.

What the tests promise: each of the first `k` numbers is at least 0.0005 times the first in size, and the number after it is at most 0.9 times its size.
