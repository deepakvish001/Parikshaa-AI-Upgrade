A cricket academy in Indore has one practice net. Before the season, batches of players book the net for the next day. A booking is two numbers `l` and `r`: the batch uses the net from minute `l` up to minute `r`. It uses the net during minute `l`, and it leaves at the moment minute `r` starts. So a batch can start at minute 30 when another batch leaves at minute 30; that is not a clash.

Too many bookings came in, and some of them clash: two bookings **clash** when both batches would be in the net at the same minute. Coach Bhatia must cancel some bookings so that no two of the kept bookings clash. Every cancelled booking means an unhappy batch, so he wants to cancel **as few as possible**.

**For each day, print the fewest bookings that must be cancelled.** If no two bookings clash, print `0`.

Write the function `fewestCancels(bookings)` (in Python and C: `fewest_cancels`) that returns this number for one day. The bookings are in any order, and the same booking can appear more than once (two copies of a booking clash with each other). A day can have up to `5 · 10^4` bookings, so trying every pair of bookings for every booking is too slow.
