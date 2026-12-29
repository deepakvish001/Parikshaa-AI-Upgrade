Choose roads that connect all `n` villages so that the chosen costs are as close to each other as possible.

There are `m` roads that can be repaired. The **spread** of a plan is the cost of its costliest chosen road minus the cost of its cheapest chosen road.

**Find the smallest spread possible. Among all plans with that spread, find the smallest total cost.** If the villages cannot all be connected, the answer is `-1`.

A plan may contain extra roads, but costs are positive, so the cheapest plan of the smallest spread never needs them.

Write the function `evenPlan(n, roads)` (in Python and C: `even_plan`) that returns the spread and the total.
