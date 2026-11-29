At the summer cricket camp in Nagpur, `n` players wear jerseys numbered 1 to `n`. For the catching drill, Coach Farida puts two different players together. She likes a **friendly pair**: two jersey numbers `i` and `j` such that no number bigger than 1 divides both. In other words, `gcdOf(i, j) = 1`.

The pair (2, 3) is friendly. The pair (4, 6) is not, because 2 divides both. The pair (3, 2) is the same pair as (2, 3), and nobody is paired with themselves.

You get `t` camps. **For each camp, print how many pairs `(i, j)` with `1 ≤ i < j ≤ n` are friendly.**

Write two functions:

- `countCoprime(n)` returns how many numbers from 1 to `n` have `gcdOf(x, n) = 1`;
- `countPairs(n)` returns the number of friendly pairs, and it should use `countCoprime`.

For `n = 1` there is only one player, so there are no pairs and the answer is 0. The number 1 is friendly with every other number.
