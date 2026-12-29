There are `m` exam duty slots and `n` teachers. **Find the smallest total extra cost of giving every teacher a different slot, or `-1` if it cannot be done.**

- Teacher `i` can sit only in slot `a_i` (the first choice) or slot `b_i` (the second choice).
- No slot can take two teachers, and every teacher must get a slot.
- The first choice is free. The second choice costs `w_i` rupees extra.
- If `a_i = b_i`, that one slot is the first choice, so it is free.

Write the function `cheapestDuty(m, a, b, w)` (in Python and C: `cheapest_duty`) that returns this number.
