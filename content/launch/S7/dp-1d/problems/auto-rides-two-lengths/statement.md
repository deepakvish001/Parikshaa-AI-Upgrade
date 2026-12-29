Find the smallest total fee to get from stop `0` to exactly stop `n`.

- Every ride goes **only forward** and covers **exactly `a` stops or exactly `b` stops**.
- Each time you get down at stop `i`, you pay `fee[i]`.
- Use the two ride types in any order, as often as you like. Never get down beyond stop `n`.

**Return the smallest total fee. If no series of rides ends exactly at `n`, the answer is `-1`.**

Write the function `cheapestTrip(n, a, b, fee)` (in Python and C: `cheapest_trip`) that returns it.
