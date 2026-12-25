A space agency will fly `n` rockets to build its satellite network. The rockets fly in the order `1, 2, ..., n`. Rocket `i` is planned for day `a_i`, but the plan may break the rules of the launch pad, so new days `x_1, ..., x_n` must be chosen.

For every `i ≥ 2` the gap must be allowed: `l_i ≤ x_i - x_{i-1} ≤ r_i`. A new day is any integer; it may also be negative.

Moving rocket `i` later costs `p_i` for every day. Moving it earlier costs `q_i` for every day. So it costs `p_i · (x_i - a_i)` if `x_i > a_i`, and `q_i · (a_i - x_i)` otherwise.

**Find the smallest total cost.**

Write the function `cheapest_calendar(a, p, q, l, r)` that returns it.
