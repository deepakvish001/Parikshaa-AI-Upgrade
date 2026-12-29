After each new rule, count the groups of flower beds that must grow the same flower.

- A ring garden has `m = p^k` beds, `0` to `m - 1`, where `p` is an odd prime.
- One new rule comes each day, for `n` days. The rule of day `i` is a number `a_i` not divisible by `p`: for every bed `x`, beds `x` and `(a_i · x) mod m` must grow the same flower.
- Old rules stay. Beds tied through a chain of rules must match, and they form one **group**.

**After each day, find the number of groups** (also the largest number of different flowers possible).

Write the function `groupCounts(p, k, rules)` (in Python and C: `group_counts`) that returns the `n` counts in order.
