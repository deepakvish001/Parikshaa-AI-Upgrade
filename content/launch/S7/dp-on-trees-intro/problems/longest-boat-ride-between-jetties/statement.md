A fishing village has `n` spots joined by `n - 1` water channels, so there is exactly one way between any two spots. Every spot `i` except spot `1` has a channel of `length[i]` metres to the spot `parent[i]`.

Some spots have a jetty, where a boat can stop. `jetty[i]` is `1` if spot `i` has one, and `0` if not. A trial ride must **start at one jetty and end at a different jetty**, and it never turns back. It may pass through any spot.

**Find the length of the longest trial ride.** If there are fewer than two jetties, the answer is `0`.

Write the function `longestRide(n, parent, length, jetty)` (in Python and C: `longest_ride`) that returns this length.
