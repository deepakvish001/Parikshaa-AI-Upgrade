Raghu the fisherman lives on island `1`. He sells his catch on island `t` and then comes back home. There are `n` islands and `m` ferries. **Each ferry runs in one direction only**: ferry `i` goes from island `u[i]` to island `v[i]`, never the other way. Every ferry trip is one ride.

The way back may use different ferries and pass different islands.

**Find the fewest total rides for going from island 1 to island t and then from island t back to island 1.** If either part is impossible, the answer is `-1`.

Write the function `roundTrip(n, u, v, t)` (in Python and C: `round_trip`).
