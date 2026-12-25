A metro has `n` stations and `m` one-way tracks. Station `1` is the depot. The tracks make no round trip: once a train leaves a station, it can never come back to it. Every station can be reached from the depot.

There are `g` crews. A crew has `k` teams, and its teams must go from the depot to `k` different stations. If one station `x` is closed, no train can enter it or pass it. A team is **stuck** if its station can no longer be reached, and this includes the team that must go to `x` itself. The crew fails when **at least `r`** of its teams are stuck.

**For each crew, count the stations `x` whose closing alone makes the crew fail.** The depot is never closed.

Write the function `riskyStations(n, tracks, crews)` (in Python and C: `risky_stations`) that returns one count for each crew.
