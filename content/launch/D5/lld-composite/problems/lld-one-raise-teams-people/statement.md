**Write the classes `Person` and `Team`** of an office budget, so that one person, a team and a team of teams answer the same questions and take the same raise.

The interface `Unit` is given:

- `cost()`: rupees this unit costs a month now.
- `raiseCost(percent)`: how many rupees a month a raise of `percent` % would add. Changes nothing.
- `canRaise(percent)`: whether this unit can take the raise. Changes nothing.
- `giveRaise(percent)`: when `canRaise(percent)` is false, returns `false` and **nobody's pay changes**. Otherwise gives the raise and returns `true`.

You write:

- `Person(pay, most)`: costs `pay`. A raise adds `percent` % of the pay of now, rounded down. A person can take it when the new pay is at most `most`.
- `Team(budget)`: starts empty.
  - `add(unit)` takes in any `Unit`. When the team's cost would then be above `budget`, it returns `false` and the unit stays out; otherwise `true`.
  - Its cost, and what a raise adds, are the sums over its units. **Each person's part is rounded down for himself.**
  - A team can take a raise when its new cost is at most `budget` **and** every unit in it can take the raise. An empty team can always.

A unit knows nothing of the team it is in, so it never looks at that team's budget: adding to an inner team, or raising it alone, may push an outer team over its budget. The outer team then can take no raise.

The program has a `Unit` of its own, `Agency`, which says no by its own rules. It never puts a unit into two teams or a team into itself.

In Python: `raise_cost`, `can_raise`, `give_raise`.
