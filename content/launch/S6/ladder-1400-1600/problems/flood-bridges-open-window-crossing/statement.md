**Find the earliest minute at which you can reach village `n` from village `1`, or `-1` if you never can.**

- There are `n` villages and `m` two-way bridges.
- Each bridge is **open** for `a` minutes, then **closed** for `b` minutes, and repeats. Every cycle starts with an open part at minute `0`.
- Crossing takes `w` minutes. You may start at minute `s` only if from `s` to `s + w` lies inside **one** open part. Arriving exactly when it closes is fine.
- You start at minute `0`. You may wait at a village, but never on a bridge.

Write `earliestArrival(n, bridges)` (in Python and C: `earliest_arrival`). Each bridge is `u v w a b`.
