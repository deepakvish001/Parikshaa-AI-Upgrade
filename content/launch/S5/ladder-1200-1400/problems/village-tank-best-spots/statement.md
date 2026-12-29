You are given `n` houses on a grid; house `i` is at `(x[i], y[i])`. A tank is built at a point `(X, Y)` with whole-number coordinates, which may be where a house stands. The pipe to house `i` is `|x[i] − X| + |y[i] − Y|` metres long.

**Print the smallest possible total length of all pipes, and the number of points `(X, Y)` that give that total.**

Several houses may stand at the same point; each needs its own pipe.

Write the functions `kthSmallest(a, k)` and `bestOnLine(a)` (in Python and C: `kth_smallest`, `best_on_line`). There can be `5 · 10^4` houses with coordinates up to `10^6` in size, so trying every house as the tank is too slow. The number of best points can pass `2^31`: use 64-bit integers.
