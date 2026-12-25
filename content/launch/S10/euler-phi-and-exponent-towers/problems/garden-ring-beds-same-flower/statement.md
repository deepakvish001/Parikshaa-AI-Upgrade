A ring garden has `m = p^k` flower beds, numbered `0` to `m - 1`, where `p` is an odd prime. The head gardener gives one new **rule** each day, for `n` days. The rule of day `i` is a number `a_i` that is not divisible by `p`. It says: for every bed `x`, the beds `x` and `(a_i · x) mod m` must grow the same flower.

Old rules stay in force. So beds that are tied through a chain of rules must all grow the same flower, and they form one **group**.

**After each day, find the number of groups.** This is also the largest number of different flowers that the garden can have.

Write the function `groupCounts(p, k, rules)` (in Python and C: `group_counts`) that returns the `n` counts in order.
