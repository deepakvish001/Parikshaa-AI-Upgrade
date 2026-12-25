A college has `m` exam duty slots and `n` teachers. Teacher `i` can sit only in slot `a_i` (the first choice) or slot `b_i` (the second choice). No slot can take two teachers, and every teacher must get a slot.

If teacher `i` is given the second choice, the office pays `w_i` rupees as an extra. The first choice is free. If `a_i = b_i`, that one slot is the first choice, so it is free.

**Find the smallest total extra, or `-1` if the teachers cannot all get different slots.**

Write the function `cheapestDuty(m, a, b, w)` (in Python and C: `cheapest_duty`) that returns this number.
