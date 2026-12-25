Before Diwali, a sweet shop needs `k` helpers. `n` people stand in a line outside, and person `i` asks for `cost[i]` rupees for the season.

The owner hires **one person at a time**. Each time she looks only at the first `c` people and the last `c` people who are **still in the line**, and hires the cheapest of them. If two ask the same, she takes the one who stands earlier in the line. The hired person leaves the line. When fewer than `2c` people are left, she looks at all of them.

**Find the total money paid to the `k` hired helpers.**

Write the function `hireCost(cost, k, c)` (in Python and C: `hire_cost`) that returns this total.
