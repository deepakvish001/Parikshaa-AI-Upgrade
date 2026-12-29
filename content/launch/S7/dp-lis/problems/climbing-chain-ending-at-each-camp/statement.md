For every camp, find the length of the longest strictly rising chain that ends there.

There are `n` camps in walking order, and camp `i` is at height `h[i]`. A **climb** is a set of camps, taken in walking order, where each camp is strictly higher than the one chosen before it. Camps in between may be skipped.

**For every camp, return the largest number of camps in a climb that ends at that camp.**

Write the function `climbLengths(n, h)` (in Python and C: `climb_lengths`) that gives these `n` numbers.
