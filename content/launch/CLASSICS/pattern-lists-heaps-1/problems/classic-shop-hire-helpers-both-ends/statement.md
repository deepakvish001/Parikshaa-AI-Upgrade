Hire `k` people one at a time from the two ends of a line, and report the total paid. `n` people stand in a line, and person `i` asks for `cost[i]` rupees.

Each time, look only at the first `c` people and the last `c` people who are **still in the line**, and hire the cheapest of them. If two ask the same, take the one who stands earlier in the line. The hired person leaves the line. When fewer than `2c` people are left, look at all of them.

**Find the total money paid to the `k` hired helpers.**

Write the function `hireCost(cost, k, c)` (in Python and C: `hire_cost`) that returns this total.
