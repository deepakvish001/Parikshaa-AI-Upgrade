**Choose refuge chambers to make the bill as small as possible, and return that bill.** `n` chambers form a tree: chamber `1` is at the top, and every other `i` is joined to `up[i]`, a smaller number. Tunnels go both ways.

At least one chamber becomes a **refuge**; a refuge in `v` costs `cost[v]`. All `crew[v]` miners of chamber `v` walk together to one refuge, whichever is best for the plan. Walking `d` tunnels charges `crew[v] · d · d`. A crew whose own chamber is a refuge is charged nothing.

The **bill** is the cost of all refuges plus all crew charges.

Write `safestPlan(n, up, crew, cost)` (in Python and C: `safest_plan`) that returns this number.
