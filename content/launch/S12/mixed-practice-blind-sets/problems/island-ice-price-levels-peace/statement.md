**Choose a level for every island so that every promise is kept and the total of costs and losses is as small as possible. Return that total, or `-1` if no choice keeps them all.**

- There are `n` islands. Each gets one **level** from `1` to `K`.
- Giving island `i` the level `j` costs `cost[i][j]` rupees.
- There are `m` conditions, each written as `t u v w`:
  - `t = 1`: if the level of `u` is higher than the level of `v`, you lose `w` rupees for **every level of difference**. If it is not higher, nothing is lost.
  - `t = 2`: a promise. The level of `u` minus the level of `v` **must be at most** `w`. Here `w` may be negative.

Write the function `leastTrouble(n, K, cost, rules)` (in Python and C: `least_trouble`) that returns this value.
