A truck company has `n` towns joined by `m` one-way highway roads. Road number `i` goes from `u` to `v`. A **loop** is a trip that follows roads and returns to the town where it started.

Trucks that enter a loop can circle for ever, so the company wants to close **exactly one** road, after which no loop is left.

**Find every road whose closing alone removes all loops. Return their numbers in increasing order. If there is no loop to begin with, return -1.**

Write the function `roadsToClose(n, roads)` (in Python and C: `roads_to_close`).
