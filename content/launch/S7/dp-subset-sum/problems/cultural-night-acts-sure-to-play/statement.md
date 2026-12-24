A colony is planning its Navratri cultural night. There are `n` acts, and act `i` lasts `d[i]` minutes. The stage is booked for exactly `t` minutes, so the organisers will pick some acts whose lengths add up to **exactly** `t`. An act is played in full, at most once. Several different picks may be possible.

A performer wants to know whether to rehearse no matter what. **Find every act that is part of every possible pick.** Acts are numbered from 1, and two acts of equal length are still different acts.

Write the function `sureActs(n, t, d)` (in Python and C: `sure_acts`) that returns these numbers in increasing order.
