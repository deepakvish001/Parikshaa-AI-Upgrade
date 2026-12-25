An island council fixes the price of ice. Each of the `n` islands gets one **level** from `1` to `K`. Giving island `i` the level `j` costs the council `cost[i][j]` rupees.

There are `m` conditions, each written as `t u v w`:

- `t = 1`: smugglers. If the level of `u` is higher than the level of `v`, the council loses `w` rupees for **every level of difference**. If it is not higher, nothing is lost.
- `t = 2`: a promise. The level of `u` minus the level of `v` **must be at most** `w`. Here `w` may be negative.

**Find the smallest total of costs and losses over all choices of levels that keep every promise.** If no choice keeps them all, the answer is `-1`.

Write the function `leastTrouble(n, K, cost, rules)` (in Python and C: `least_trouble`) that returns this value.
