There are `n` stall prices `a[i]`. The **spread** of a group (any non-empty subset of stalls) is its costliest price minus its cheapest; one stall has spread 0. Groups with different stalls are different, even at equal prices.

**Print the sum of the spreads of all `2^n - 1` groups, modulo `10^9 + 7`.**

Write `spreadSum(a)` (in Python and C: `spread_sum`). Listing groups is impossible for `n = 10^5`: after sorting, think about the pick/not-pick choices that make a price the **maximum** of a group, and those that make it the **minimum**.

Print a number from `0` to `10^9 + 6`. Keep powers of two modulo `10^9 + 7` too, and fix a negative difference before printing.
