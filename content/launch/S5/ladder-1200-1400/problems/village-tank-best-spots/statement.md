In a village near Indore the lanes form a neat grid: some run east to west, the others north to south, one lane at every whole number. House `i` stands at the crossing `(x[i], y[i])`. The panchayat will build one water tank at a crossing `(X, Y)` with whole-number coordinates, anywhere in the village, even on a crossing where a house stands.

Every house gets its own pipe to the tank, and pipes run only along the lanes. So the pipe of house `i` is `|x[i] − X| + |y[i] − Y|` metres long.

Sarpanch Meena ji wants the least pipe in total. **Print the smallest possible total length of all pipes, and the number of crossings `(X, Y)` where the tank gives that smallest total.**

Several houses may stand at the same crossing; each needs its own pipe.

Write the functions `kthSmallest(a, k)` and `bestOnLine(a)` (in Python and C: `kth_smallest`, `best_on_line`). There can be `5 · 10^4` houses with coordinates up to `10^6` in size, so trying every house as the tank is too slow. The number of best crossings can pass `2^31`: use 64-bit integers.
