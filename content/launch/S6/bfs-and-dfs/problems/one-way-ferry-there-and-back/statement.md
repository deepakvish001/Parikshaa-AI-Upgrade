**Find the fewest total rides to go from island 1 to island t and then from island t back to island 1.** If either part is impossible, the answer is `-1`.

- There are `n` islands and `m` ferries.
- **Each ferry runs one way only**: ferry `i` goes from island `u[i]` to island `v[i]`. Every ferry trip is one ride.
- The way back may use different ferries and islands.

Write `roundTrip(n, u, v, t)` (in Python and C: `round_trip`).
