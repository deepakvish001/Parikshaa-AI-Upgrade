A tracking station plans one dish for the next `n` hours. In hour `t` the dish may run for `x_t` minutes, where `x_t` is a whole number from `0` to `u_t`.

One minute in hour `t` is worth `g_t` points. `g_t` is negative when the power costs more than the data is worth.

There are `m` rules. Rule `j` says that the total number of minutes in the hours `l_j, l_j+1, ..., r_j` must be at least `lo_j` and at most `hi_j`.

**Find the largest total worth of a plan that follows every rule.** If no plan follows all of them, print `NO`.

Write the function `bestPlan(u, g, rules)` (in Python and C: `best_plan`). It returns the largest total worth, or nothing when there is no plan; the starter shows the exact form in your language.
