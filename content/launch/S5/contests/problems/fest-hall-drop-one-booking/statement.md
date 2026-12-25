The college fest has one practice hall. Today it is open from minute `0` to minute `T`. There are `n` bookings. Booking `i` keeps the hall busy from minute `s[i]` to minute `e[i]`. Bookings may overlap, since two clubs can share the hall.

The drama club needs the hall **empty** for as long as possible without a break. The fest secretary allows them to **cancel exactly one booking**.

A free stretch is a part of the day, from minute `x` to minute `y`, with no remaining booking in between. Its length is `y - x`. A booking that ends at minute `x` leaves the hall free from `x`.

**Find the longest free stretch that can be got, and which booking to cancel for it.** Bookings are numbered `1` to `n` in the input order. If several bookings give the same longest stretch, take the smallest number.

Write the function `bestCancel(n, T, s, e)` (in Python and C: `best_cancel`) that returns the length and the booking number.
