An airport plans days `1 … D` of standby duty. Pilot `i` is booked for all days from `l_i` to `r_i`. With chance `p_i` percent the pilot is sick and misses the **whole** booking. Pilots fall sick independently.

A day is **uncovered** if no pilot who is well is booked on it. A day with no booking at all is uncovered too. A **gap** is a longest run of consecutive uncovered days.

**Find the expected number of gaps.** Print it modulo `998244353`: an expected value `P/Q` is printed as `P · Q^(-1)` modulo that prime.

Write the function `expectedStretches(days, pilots)` (in Python and C: `expected_stretches`) that returns this value.
