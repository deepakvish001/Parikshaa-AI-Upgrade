**For each given number `x`, find the smallest number larger than `x` and the largest number smaller than `x` that have the same count of `1` bits as `x`.** If one of the two does not exist, give `-1` in its place.

The numbers are shown on **30 lamps**, lamp `i` (counted from `0`) being bit `i`, so only numbers from `0` to `2^30 − 1` count.

Write the function `lampNeighbours(x)` (in Python and C: `lamp_neighbours`) that returns the larger number and then the smaller number. Each call should take constant time.
