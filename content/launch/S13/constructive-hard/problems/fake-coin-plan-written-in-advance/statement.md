**Find the smallest number of weighings and a plan with that many weighings, or say that no plan works.** If there are several plans, print any one of them.

- There are `n` coins that look the same, numbered `1` to `n`. Exactly one is fake: a little heavier or a little lighter than a good one, but nobody knows which.
- If `g = 1`, there is also one more coin, number `0`, that is surely good. If `g = 0`, there is no coin `0`.
- In one weighing you put the same number of coins, at least 1, on each pan of a balance. It shows that the left pan is heavier, the right pan is heavier, or both are equal.
- The whole plan is fixed **before** the first weighing. So no weighing may depend on an earlier result.
- When all weighings are done, the results must always tell which coin is fake. Heavier or lighter need not be known.

Write the function `planWeighings(n, g)` (in Python and C: `plan_weighings`) that returns the plan.
