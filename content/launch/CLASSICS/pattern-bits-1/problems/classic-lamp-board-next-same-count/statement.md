For the Dussehra cricket match, the ground has a board with **30 lamps** in a row. A number `x` is shown in binary: lamp `i` (counted from `0`) is on when bit `i` of `x` is 1. So the board can show any number from `0` to `2^30 − 1`.

The electrician wants to change the number but keep **exactly as many lamps on** as now.

**For each given number `x`, find the smallest number larger than `x` and the largest number smaller than `x` that the board can show with the same count of lamps on.** If one of the two does not exist, give `-1` in its place.

Write the function `lampNeighbours(x)` (in Python and C: `lamp_neighbours`) that returns the larger number and then the smaller number. Each call should take constant time.
