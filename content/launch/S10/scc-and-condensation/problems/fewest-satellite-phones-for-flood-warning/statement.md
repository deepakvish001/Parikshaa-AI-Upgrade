Choose villages for satellite phones, at the smallest total cost, so that every village gets the flood warning.

There are `n` villages and `m` **one-way** relays. A relay `u v` means: as soon as village `u` gets a warning, village `v` gets it too. It does not work from `v` to `u`.

Some villages already have a radio and get the warning from the office. A phone given to village `i` costs `cost[i]` rupees, and that village gets the warning from the office as well.

**Every village must get the warning. Return the number of new phones in the cheapest plan and their total cost.**

Write the function `warningPlan(n, cost, radio, edges)` (in Python and C: `warning_plan`).
