`n` rockets fly in the order `1, 2, ..., n`. Rocket `i` is planned for day `a_i`, but new days `x_1, ..., x_n` must be chosen.

For every `i ≥ 2` the gap must be allowed: `l_i ≤ x_i - x_{i-1} ≤ r_i`. A new day is any integer, possibly negative.

Moving rocket `i` later costs `p_i` per day; moving it earlier costs `q_i` per day. So it costs `p_i · (x_i - a_i)` if `x_i > a_i`, and `q_i · (a_i - x_i)` otherwise.

**Find the smallest total cost.**

Write the function `cheapest_calendar(a, p, q, l, r)` that returns it.
