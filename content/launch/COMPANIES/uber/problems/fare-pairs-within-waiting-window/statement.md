There are `n` bookings; booking `i` was made at minute `t[i]` with fare `f[i]` rupees. They are **not** given in time order. **Count the pairs of bookings that can share a bill.**

Both must hold:

1. their minutes differ by **at most `w`**, and
2. the sum of the two fares is a multiple of `m`.

A pair is two different bookings, and `(i, j)` is the same pair as `(j, i)`.

Write the function `countPairs(t, f, m, w)` (in Python and C: `count_pairs`) that returns the count.
