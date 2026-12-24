There are `n` villages and `m` low bridges, each usable in both directions. A dam upstream releases water on a fixed timetable, so every bridge has its own cycle: it is **open** for `a` minutes, then **closed** for `b` minutes, then open again for `a` minutes, and so on. Every cycle starts with an open part at minute `0`.

Crossing a bridge takes `w` minutes. You may start at minute `s` only if the bridge stays open for the whole crossing: from `s` to `s + w` must lie inside **one** open part. Reaching the other side exactly when it closes is fine.

You start at village `1` at minute `0`. You may wait at a village as long as you like, but never on a bridge.

**Find the earliest minute at which you can reach village `n`, or `-1` if you never can.**

Write the function `earliestArrival(n, bridges)` (in Python and C: `earliest_arrival`). Each bridge is `u v w a b`.
