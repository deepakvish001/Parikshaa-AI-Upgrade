A city has `n` stops, numbered 1 to `n`, and `m` two-way rides booked in a cab app. Ride `i` joins stops `a[i]` and `b[i]` and has fare `f[i]`.

The app has an offer: your **2nd, 4th, 6th, ...** ride of the trip costs `f - D`, but never less than 0. Your 1st, 3rd, 5th, ... ride costs the full fare `f`. The count follows the rides you take, not the roads, so taking the same ride again counts as a new ride.

**Find the smallest total money needed to go from stop 1 to stop `n`.** You may visit a stop and use a ride as many times as you like. If stop `n` cannot be reached, the answer is `-1`.

Write the function `cheapestTrip(n, D, a, b, f)` (in Python and C: `cheapest_trip`) that returns it.
