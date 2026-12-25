Meena has a garland for the village fair. It is a string `s`: every letter is one flower, and the letter tells its kind. The fair has a rule for every kind: at most `lim` flowers of that kind may sit **next to each other**. A limit of `0` means that no flower of that kind may stay at all.

Meena may pull out any flowers. Pulling out flower `i` costs `cost[i]` rupees. After a flower is pulled out, the two sides slide together, so flowers that were apart can become neighbours. The order of the others never changes.

**Find the smallest total cost that makes the garland follow the rule.** An empty garland follows the rule.

Write the function `trimCost(s, lim, cost)` (in Python and C: `trim_cost`). `lim` has 26 numbers, for the kinds `a` to `z`.
