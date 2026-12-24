There are `n` villages and `m` roads that can be repaired after the flood. Each contractor wants jobs of similar size, so the district does not look at the total cost first.

It must choose repairs that connect every village to every other village. The **spread** of a plan is the cost of its costliest chosen road minus the cost of its cheapest chosen road.

**Find the smallest spread possible. Among all plans with that spread, find the smallest total cost.** If the villages cannot all be connected, the answer is `-1`.

A plan may contain extra roads, but with positive costs the cheapest plan of the smallest spread never needs them.

Write the function `evenPlan(n, roads)` (in Python and C: `even_plan`) that returns the spread and the total.
