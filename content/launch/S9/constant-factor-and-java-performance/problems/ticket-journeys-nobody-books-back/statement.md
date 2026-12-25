A ticket counter wrote down `n` bookings. Booking `i` is for a journey from station code `src[i]` to station code `dst[i]`.

A booking is **lonely** if no booking at all goes the opposite way, from `dst[i]` to `src[i]`. A pair of stations is **two-way** if there is at least one booking in each direction between them. A two-way pair is counted once, however many bookings it has.

**Find the number of lonely bookings and the number of two-way pairs.**

Write the function `oneWayBookings(n, src, dst)` (in Python and C: `one_way_bookings`) that returns these two numbers.
