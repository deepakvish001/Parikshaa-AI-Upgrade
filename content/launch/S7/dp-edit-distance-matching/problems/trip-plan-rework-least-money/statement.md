Turn the list of daily budgets `a` into the list `b` at the least total fee.

The order of days matters. The changes allowed:

- change a day's budget from `x` rupees to `y` rupees, for `|x − y|` rupees;
- remove any one day, for `f` rupees;
- insert a new day with any budget, anywhere, for `f` rupees.

**Return the least total fee that makes the list exactly equal to `b`.**

Write the function `reworkCost(a, b, f)` (in Python and C: `rework_cost`).
