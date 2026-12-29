Find the items that appear in every subset whose sum is exactly `t`.

There are `n` acts, and act `i` lasts `d[i]` minutes. You pick some acts whose lengths add up to **exactly** `t`. An act is used in full, at most once. Several picks may be possible.

**Return every act that is part of every possible pick.** Acts are numbered from 1, and two acts of equal length are still different acts.

Write the function `sureActs(n, t, d)` (in Python and C: `sure_acts`) that returns these numbers in increasing order.
