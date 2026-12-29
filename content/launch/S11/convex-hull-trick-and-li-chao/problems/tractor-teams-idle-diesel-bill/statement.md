`n` tractors, tractor `i` with `power[i]` horsepower. Every tractor must join **exactly one** team, and every team needs **at least `k`** tractors. A team may hold any tractors, in any order of their numbers.

A team costs `fee` rupees plus `(strongest - weakest)^2` rupees. You may make as many teams as you like.

**Find the smallest total cost of all teams.**

Write the function `teamCost(n, k, fee, power)` (in Python and C: `team_cost`) that returns this cost.
