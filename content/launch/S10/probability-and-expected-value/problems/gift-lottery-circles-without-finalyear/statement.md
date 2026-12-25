`n` students of a hostel hold a gift lottery. In the end every student gives exactly one gift and receives exactly one gift. A student may draw their own name.

Some slips are fixed already: if `to_i` is not `0`, student `i` gives to student `to_i`. The other givers and receivers are matched by lottery: **every complete matching that agrees with the fixed slips is equally likely.**

Follow the gifts from a student: you return to the start. Such a ring of students is a **circle**. Some students are in their final year: `s_i` is `1` for them and `0` for the others.

**Find the expected number of circles that contain no final-year student**, modulo `998244353`. The answer is a fraction `P/Q`; print `P · Q^(-1) mod 998244353`.

Write the function `freeCircles(to, s)` (in Python and C: `free_circles`) that returns this value.
