**Find the smallest total money needed to go from stop 1 to stop `n`.** If stop `n` cannot be reached, the answer is `-1`.

- There are `n` stops, numbered 1 to `n`, and `m` two-way rides. Ride `i` joins stops `a[i]` and `b[i]` and has fare `f[i]`.
- Your **2nd, 4th, 6th, ...** ride of the trip costs `f - D`, but never less than 0.
- Your 1st, 3rd, 5th, ... ride costs the full fare `f`.
- The count follows the rides you take, not the roads, so taking the same ride again counts as a new ride.
- You may visit a stop and use a ride as many times as you like.

Write the function `cheapestTrip(n, D, a, b, f)` (in Python and C: `cheapest_trip`) that returns it.
