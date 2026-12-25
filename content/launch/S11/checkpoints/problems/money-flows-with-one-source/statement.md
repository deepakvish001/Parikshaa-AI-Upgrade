A forensic accountant has `n` bank accounts, numbered `1` to `n`, and `m` pairs of accounts. For each pair she knows that money moved between the two, **in exactly one of the two directions**, but the direction is lost.

She also knows three facts about the true directions:

1. Money never went round in a circle: no chain of payments starts at an account and comes back to it.
2. Account `s` is the only account that received no payment on any of its pairs.
3. Account `t` is the only account that sent no payment on any of its pairs.

**Count the ways to give a direction to all `m` pairs so that all three facts hold.** If no way exists, the answer is `0`.

Write the function `countWays(n, s, t, u, v)` (in Python and C: `count_ways`), where pair `i` is `(u[i], v[i])`.
