Each of `n` parts must be tested on exactly one of the days `1..K`; several parts may share a day. Testing part `i` on day `d` costs `cost[i][d]`.

There are `a` **order rules**: `x y g` means part `y` must be tested **at least `g` days after** part `x`: `day_y - day_x ≥ g`.

There are `s` **shared teams**: a share `u v w` adds `w · |day_u - day_v|` to the cost.

**Find the smallest total cost of a plan that obeys every order rule.** If no plan obeys all of them, the answer is `-1`.

Write the function `cheapestPlan(n, K, cost, rules, shares)` (in Python and C: `cheapest_plan`) that returns this answer. The row of part `i` in `cost` holds its costs for days `1, 2, ..., K` in this order, and the rules and shares use part numbers from `1`.
