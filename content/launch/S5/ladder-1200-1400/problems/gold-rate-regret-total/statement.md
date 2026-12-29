You are given gold prices `p[0], p[1], ..., p[n - 1]` over `n` days. A pair of days `i < j` has a **regret** when the later price is lower:

- if `p[i] > p[j]`, the regret is `p[i] - p[j]`;
- if `p[i] ≤ p[j]`, the regret is 0. Equal prices give no regret.

**Print the total regret: the sum of the regrets of all pairs of days.**

For example, with the prices `5 3 8 2 6` the pairs with a regret are `5` and `3` (2), `5` and `2` (3), `3` and `2` (1), `8` and `2` (6), and `8` and `6` (2). The total is `14`.

Write the function `totalRegret(p)` (in Python and C: `total_regret`), which returns the total. With up to `100000` days there are about `5 · 10^9` pairs, so checking every pair is far too slow.
