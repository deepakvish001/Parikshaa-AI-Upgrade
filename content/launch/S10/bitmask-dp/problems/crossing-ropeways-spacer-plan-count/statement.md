Join every lower station to a different upper station so that the total cost is smallest, and count the cheapest plans.

- There are `n` lower and `n` upper stations, numbered `1..n` from left to right.
- A rope from lower `i` to upper `j` costs `cost[i][j]`. If it is `-1`, that rope cannot be hung.
- **Every** lower station gets one rope, each to a **different** upper station.
- Two ropes **cross** if one starts left of the other but ends right of it. Each crossing pair needs one spacer costing `p`. So a rope crossing three others needs three spacers.

**Find the smallest total cost of ropes and spacers, and how many different plans reach it.** Plans differ if some lower station joins a different upper station.

Write the function `cheapestRopes(n, p, cost)` (in Python and C: `cheapest_ropes`) that returns these two numbers.
