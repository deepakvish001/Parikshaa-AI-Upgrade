Magician Farhan has `n` coins that look the same, numbered `1` to `n`. Exactly one of them is fake. The fake coin is a little heavier or a little lighter than a good one, but nobody knows which. If `g = 1`, he also has one more coin, number `0`, that is surely good. If `g = 0`, there is no coin `0`.

He uses a balance with two pans. In one weighing he puts the same number of coins, at least 1, on each pan. The balance shows that the left pan is heavier, that the right pan is heavier, or that both are equal.

For his show the whole plan must be printed **before** the first weighing. So no weighing may depend on an earlier result. When all weighings are done, the results must always tell him which coin is the fake one. He does not need to know if it is heavier or lighter.

**Find the smallest number of weighings and a plan with that many weighings, or say that no plan works.** If there are several plans, print any one of them.

Write the function `planWeighings(n, g)` (in Python and C: `plan_weighings`) that returns the plan.
