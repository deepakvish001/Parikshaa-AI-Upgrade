Accept or refuse time bookings one by one, so that no three ever run at once. There are **two** projectors. Each request asks for one from minute `start` up to minute `end`. It is returned at minute `end`, so another booking can begin at that same minute. Any free projector may be used, and a teacher may be moved from one to the other in the middle of a booking.

Requests are answered at once, in the order they come. A request is **refused** if accepting it would mean that at some moment three accepted bookings are running together. A refused booking is forgotten. Otherwise it is accepted.

**Say for every request whether it is accepted.** Write the function `acceptBookings(start, end)` (in Python and C: `accept_bookings`) that returns `1` or `0` for each request, in order.
