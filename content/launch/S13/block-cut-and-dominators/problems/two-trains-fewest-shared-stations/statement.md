A one-way metro has `n` stations and `m` one-way links. Station `1` is the depot. Every station can be reached from the depot, and no train that leaves a station can ever come back to it.

Every morning two trains start at the depot. One ends its run at station `a`, the other at station `b`, where `a` and `b` are different and neither is the depot. A station is **shared** if both trains visit it. The start or the end of a run counts as a visit, but the depot itself is never counted as shared.

For a pair `a, b` the planner picks the two runs so that the number of shared stations is as small as possible. Call this number `s(a, b)`.

**Find the sum of `s(a, b)` over all pairs `a < b` of stations other than the depot.**

Write the function `sharedStations(n, links)` (in Python and C: `shared_stations`) that returns this sum.
