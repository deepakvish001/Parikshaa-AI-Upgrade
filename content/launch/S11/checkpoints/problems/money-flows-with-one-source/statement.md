Count the ways to give a direction to all `m` payments between bank accounts so that three facts hold.

There are `n` accounts, numbered `1` to `n`, and `m` pairs of accounts. For each pair money moved between the two, **in exactly one of the two directions**.

1. Money never went round in a circle: no chain of payments returns to its starting account.
2. Account `s` is the only account that received no payment on any of its pairs.
3. Account `t` is the only account that sent no payment on any of its pairs.

Write the function `countWays(n, s, t, u, v)` (in Python and C: `count_ways`), where pair `i` is `(u[i], v[i])`. **Return the number of ways, or `0` if none exists.**
