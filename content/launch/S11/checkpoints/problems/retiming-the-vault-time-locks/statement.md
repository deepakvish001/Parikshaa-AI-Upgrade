A bank vault has `n` time-locks in a chain. Lock `i` is now set to open at minute `t_i`. The bank wants new opening minutes `x_1, x_2, ..., x_n`. Every `x_i` is a whole number, and it may also be negative.

For safety, the gap between neighbours must stay in a window: for every `i ≥ 2`, `a_i ≤ x_i - x_{i-1} ≤ b_i`.

Changing a lock costs money. Each minute **earlier** than `t_i` costs `p_i` rupees. Each minute **later** than `t_i` costs `q_i` rupees.

**Find the least total cost of a new setting that keeps every gap in its window.** Such a setting always exists.

Write the function `leastCost(t, p, q, a, b)` (in Python and C: `least_cost`). The lists `a` and `b` have `n - 1` items: the windows for locks `2, 3, ..., n`.
