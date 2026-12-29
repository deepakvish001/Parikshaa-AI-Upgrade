You are given bookings of one cricket practice net. Find the fewest bookings to cancel so that no two of the kept bookings clash.

A booking is two numbers `l` and `r`: the batch uses the net from minute `l` up to minute `r`. It uses the net during minute `l` and leaves the moment minute `r` starts. Two bookings **clash** when both batches would be in the net in the same minute. So one batch can start at minute 30 when another leaves at minute 30.

**For each day, print the fewest bookings that must be cancelled.** If no two bookings clash, print `0`.

Write the function `fewestCancels(bookings)` (in Python and C: `fewest_cancels`) that returns this number for one day. The bookings are in any order, and the same booking can appear more than once (two copies clash with each other). A day can have up to `5 · 10^4` bookings, so trying every pair of bookings is too slow.
