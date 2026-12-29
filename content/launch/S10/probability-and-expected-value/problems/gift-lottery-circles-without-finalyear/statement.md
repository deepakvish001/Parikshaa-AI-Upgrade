Find the expected number of gift circles that contain no final-year student.

`n` students each give exactly one gift and receive exactly one. A student may draw their own name.

Some slips are fixed: if `to_i` is not `0`, student `i` gives to student `to_i`. The rest are matched by lottery: **every complete matching that agrees with the fixed slips is equally likely.**

Following the gifts from a student brings you back to the start; that ring is a **circle**. `s_i` is `1` for a final-year student and `0` otherwise.

**Return the expected number of circles with no final-year student, modulo `998244353`.** The answer is a fraction `P/Q`; print `P · Q^(-1) mod 998244353`.

Write the function `freeCircles(to, s)` (in Python and C: `free_circles`).
