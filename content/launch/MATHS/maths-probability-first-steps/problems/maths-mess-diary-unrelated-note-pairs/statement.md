Ritu keeps a diary in the hostel mess for `n` days. Each day she writes `m` yes/no notes, such as "paneer was served" or "India won". One day is now picked from the diary, all days **equally likely**.

For a note `A`, `P(A)` is the number of days with a yes for `A`, divided by `n`. Two notes `A` and `B` are called **independent** if `P(A and B) = P(A) × P(B)`. So knowing one of them does not change the chance of the other.

**Count the pairs of different notes that are independent.** The pair (A, B) is the same as (B, A).

Write the function `countFreePairs(n, m, days)` (in Python and C: `count_free_pairs`). `days[d]` is a string of `m` characters, and `1` means yes.
