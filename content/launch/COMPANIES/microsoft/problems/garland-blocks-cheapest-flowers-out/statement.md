A string `s` is a garland: each letter is one flower of that kind. **Find the smallest total cost of pulling out flowers so that the garland follows the rule.**

- For every kind, at most `lim` flowers of that kind may sit **next to each other**. A limit of `0` means no flower of that kind may stay.
- Pulling out flower `i` costs `cost[i]` rupees.
- After a flower is pulled out, the two sides slide together, so flowers that were apart can become neighbours. The order of the others never changes.
- An empty garland follows the rule.

Write the function `trimCost(s, lim, cost)` (in Python and C: `trim_cost`). `lim` has 26 numbers, for the kinds `a` to `z`.
