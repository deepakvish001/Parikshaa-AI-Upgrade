There are `n` telegraph offices, numbered `1` to `n`. A **wiring plan** uses exactly `n - 1` wires. Each wire joins two offices, and every office can reach every other office. So between two offices there is exactly one route that never repeats an office. Two plans are different if some pair of offices has a wire in one and not in the other.

A telegram from office `s` to office `t`, with `s < t`, follows that route. A plan is **good for the telegram** if the office numbers along the route only go up, from `s` to `t`. A direct wire between `s` and `t` is good too.

You get `q` telegrams. They are independent: each one is asked about all possible plans. **For each telegram, find the number of good wiring plans, modulo `1000000007`.**

Write the function `risingPlans(n, s, t)` (in Python and C: `rising_plans`) that returns the answer for one telegram.
