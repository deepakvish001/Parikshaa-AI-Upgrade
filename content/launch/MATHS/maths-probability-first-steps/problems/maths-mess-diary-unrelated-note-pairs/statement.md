A diary covers `n` days, with `m` yes/no notes each day. One day is picked, all days **equally likely**. For a note `A`, `P(A)` is the number of days with a yes for `A`, divided by `n`. Notes `A` and `B` are **independent** if `P(A and B) = P(A) × P(B)`.

**Count the pairs of different notes that are independent.** The pair (A, B) is the same as (B, A).

Write the function `countFreePairs(n, m, days)` (in Python and C: `count_free_pairs`). `days[d]` is a string of `m` characters, and `1` means yes.
