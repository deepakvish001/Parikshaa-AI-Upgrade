A dish runs `x_t` minutes in hour `t` of the next `n` hours. `x_t` is a whole number from `0` to `u_t`. **Find the largest total worth of a plan that follows every rule.**

- One minute in hour `t` is worth `g_t` points; `g_t` can be negative (power costs more than the data).
- There are `m` rules. Rule `j`: the total minutes in hours `l_j, l_j+1, ..., r_j` must be at least `lo_j` and at most `hi_j`.

If no plan follows all rules, print `NO`.

Write the function `bestPlan(u, g, rules)` (in Python and C: `best_plan`). It returns the largest total worth, or nothing when there is no plan; the starter shows the exact form in your language.
