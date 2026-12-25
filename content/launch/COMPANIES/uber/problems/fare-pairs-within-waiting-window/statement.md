A cab company has `n` bookings from one day. Booking `i` was made at minute `t[i]`, and its fare is `f[i]` rupees. The bookings are **not** given in the order of time.

The company can put two bookings on **one shared bill** only if both of these hold:

1. their minutes differ by **at most `w`**, and
2. the sum of the two fares is a multiple of `m` (so the bill splits into whole notes of value `m`).

**Count the pairs of bookings that can share a bill.** A pair is two different bookings, and `(i, j)` is the same pair as `(j, i)`.

Write the function `countPairs(t, f, m, w)` (in Python and C: `count_pairs`) that returns the count.
