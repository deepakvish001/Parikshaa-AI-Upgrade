A film studio takes bookings for `d` days. The floors are all alike, but some are under repair on some days: on day `t` only `c[t]` floors are free.

There are `k` requests. Request `i` wants one floor on every day from `l` to `r`, and pays `fee` rupees if it is accepted. A crew may move to another floor overnight. On any day, the number of accepted requests covering that day must not be more than the free floors.

**Find the largest total fee the studio can collect.** A request is accepted in full or not at all.

Write the function `bestBookings(d, k, c, l, r, fee)` (in Python and C: `best_bookings`) that returns this total.
