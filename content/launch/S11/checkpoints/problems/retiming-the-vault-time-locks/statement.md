Find the least total cost of new opening minutes `x_1, x_2, ..., x_n` for a chain of `n` time-locks.

- Lock `i` is now set to minute `t_i`.
- Every `x_i` is a whole number, possibly negative.
- For every `i ≥ 2`, the gap must satisfy `a_i ≤ x_i - x_{i-1} ≤ b_i`.
- Each minute **earlier** than `t_i` costs `p_i` rupees. Each minute **later** costs `q_i` rupees.

A setting that keeps every gap in its window always exists.

Write the function `leastCost(t, p, q, a, b)` (in Python and C: `least_cost`). The lists `a` and `b` have `n - 1` items: the windows for locks `2, 3, ..., n`. **Return the least total cost.**
