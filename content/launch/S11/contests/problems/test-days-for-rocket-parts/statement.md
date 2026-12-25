Before a launch, `n` parts of the rocket must each be tested on exactly one of the days `1..K`. Several parts may be tested on the same day. Testing part `i` on day `d` costs `cost[i][d]`.

There are `a` **order rules**. A rule `x y g` means that part `y` must be tested **at least `g` days after** part `x`: `day_y - day_x ≥ g`.

There are also `s` **shared teams**. A share `u v w` means that one team tests both parts `u` and `v`. It adds `w · |day_u - day_v|` to the cost, because the team waits between the two tests.

**Find the smallest total cost of a plan that obeys every order rule.** If no plan obeys all of them, the answer is `-1`.

Write the function `cheapestPlan(n, K, cost, rules, shares)` (in Python and C: `cheapest_plan`) that returns this answer. The row of part `i` in `cost` holds its costs for days `1, 2, ..., K` in this order, and the rules and shares use part numbers from `1`.
