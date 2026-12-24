A road to a temple has stops numbered `0` to `n`. You start at stop `0`, and the temple is at stop `n`. Shared autos on this road drive **only forward**, and every ride covers **exactly `a` stops or exactly `b` stops**.

Each time you get down at stop `i`, you pay that stop's fee `fee[i]`. You may use the two ride types in any order, as often as you like, but you can never get down beyond stop `n`.

**Find the smallest total fee to get down exactly at stop `n`.** If no series of rides ends exactly there, the answer is `-1`.

Write the function `cheapestTrip(n, a, b, fee)` (in Python and C: `cheapest_trip`) that returns it.
