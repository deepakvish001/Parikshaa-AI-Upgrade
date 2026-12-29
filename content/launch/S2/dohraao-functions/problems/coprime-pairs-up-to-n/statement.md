**For each of `t` camps, print how many pairs `(i, j)` with `1 ≤ i < j ≤ n` are friendly.**

`i` and `j` are **friendly** when no number bigger than 1 divides both, that is `gcdOf(i, j) = 1`. (2, 3) is friendly; (4, 6) is not. (3, 2) is the same pair as (2, 3), and nobody pairs with themselves.

Write two functions:

- `countCoprime(n)` returns how many numbers from 1 to `n` have `gcdOf(x, n) = 1`;
- `countPairs(n)` returns the number of friendly pairs, using `countCoprime`.

For `n = 1` the answer is 0. The number 1 is friendly with every other number.
