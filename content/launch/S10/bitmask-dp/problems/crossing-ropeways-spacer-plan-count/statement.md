A valley has `n` lower stations and the ridge above it has `n` upper stations. Both are numbered `1..n` from left to right. The engineers must hang one rope from **every** lower station, each to a **different** upper station.

A rope from lower station `i` to upper station `j` costs `cost[i][j]`. If `cost[i][j]` is `-1`, that rope cannot be hung.

Two ropes **cross** if one starts to the left of the other but ends to the right of it. Every crossing pair of ropes needs one spacer, and a spacer costs `p`. So one rope that crosses three others needs three spacers.

**Find the smallest total cost of ropes and spacers, and how many different plans reach that cost.** Two plans are different if some lower station is joined to a different upper station.

Write the function `cheapestRopes(n, p, cost)` (in Python and C: `cheapest_ropes`) that returns these two numbers.
