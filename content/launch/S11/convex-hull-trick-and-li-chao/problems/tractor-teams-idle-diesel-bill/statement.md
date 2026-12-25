A co-operative has `n` tractors, and tractor `i` has `power[i]` horsepower. Before the harvest every tractor must join **exactly one** team, and every team needs **at least `k`** tractors. A team may hold any tractors, in any order of their numbers.

In a team, the stronger tractors keep waiting for the weakest one and burn diesel. So a team costs `fee` rupees (for its trolley) plus `(strongest - weakest)^2` rupees. You may make as many teams as you like.

**Find the smallest total cost of all teams.**

Write the function `teamCost(n, k, fee, power)` (in Python and C: `team_cost`) that returns this cost.
