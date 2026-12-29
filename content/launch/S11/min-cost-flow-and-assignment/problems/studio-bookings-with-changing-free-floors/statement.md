A studio takes bookings for `d` days, and on day `t` only `c[t]` floors are free. There are `k` requests; request `i` wants one floor on every day from `l` to `r`, and pays `fee` rupees if accepted. **Find the largest total fee the studio can collect.**

- The floors are all alike, and a crew may move to another floor overnight.
- On any day, the number of accepted requests covering that day must not be more than the free floors.
- A request is accepted in full or not at all.

Write the function `bestBookings(d, k, c, l, r, fee)` (in Python and C: `best_bookings`) that returns this total.
