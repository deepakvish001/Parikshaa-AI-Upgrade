Cancel exactly one booking so that the hall is free for as long as possible without a break.

The hall is open from minute `0` to minute `T`. Booking `i` of `n` keeps it busy from minute `s[i]` to minute `e[i]`. Bookings may overlap.

A free stretch is from minute `x` to minute `y` with no remaining booking in between; its length is `y - x`. A booking ending at minute `x` leaves the hall free from `x`.

**Return the longest free stretch and the booking to cancel.** Bookings are numbered `1` to `n` in input order. If several give the same longest stretch, take the smallest number.

Write the function `bestCancel(n, T, s, e)` (in Python and C: `best_cancel`).
