Find the longest path in a tree whose two ends are both marked nodes.

There are `n` spots joined by `n - 1` water channels, so there is exactly one way between any two spots. Every spot `i` except spot `1` has a channel of `length[i]` metres to the spot `parent[i]`.

`jetty[i]` is `1` if spot `i` has a jetty, and `0` if not. A ride must **start at one jetty and end at a different jetty**, and it never turns back. It may pass through any spot.

**Return the length of the longest ride.** If there are fewer than two jetties, the answer is `0`.

Write the function `longestRide(n, parent, length, jetty)` (in Python and C: `longest_ride`) that returns this length.
