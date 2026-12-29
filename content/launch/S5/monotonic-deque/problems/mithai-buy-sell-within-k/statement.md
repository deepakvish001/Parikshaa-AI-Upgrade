You are given khoya prices `p[1], ..., p[n]` for `n` days. Make exactly **one trade**: buy on day `i` and sell on a later day `j` with

- `1 ≤ j − i ≤ k` (not on the same day);
- profit `p[j] − p[i]`, which can be negative.

**Print the largest profit.** If every allowed trade is a loss, print the smallest loss as a negative number.

The input has `t` test cases; answer each on its own. Write the function `bestTrade(p, k)` (in Python and C: `best_trade`) that returns the answer for one case. Checking all `k` buy days for every sell day is too slow when `n` and `k` are both near `10^5`.
