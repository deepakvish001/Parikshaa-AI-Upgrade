The school library owns **two** projectors. Teachers come one after another and ask for a projector from minute `start` up to minute `end`. The projector is returned at minute `end`, so another booking can begin at that same minute. Any free projector may be used, and a teacher may be handed from one projector to the other in the middle of a booking.

The librarian answers each request at once, in the order they come. She **refuses** a request if accepting it would mean that at some moment three accepted bookings are running together. A refused booking is forgotten. Otherwise she accepts it.

**Say for every request whether it is accepted.** Write the function `acceptBookings(start, end)` (in Python and C: `accept_bookings`) that returns `1` or `0` for each request, in order.
