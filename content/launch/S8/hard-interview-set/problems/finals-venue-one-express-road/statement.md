A district league has `n` towns joined by `n - 1` two-way roads, so there is exactly one route between any two towns. Road `i` joins towns `u` and `v` and takes `t` minutes. Town `i` has `teams[i]` teams.

The league picks one town as the venue of the finals. It may also turn **at most one** road into an express road, which takes `0` minutes. Then every team travels from its town to the venue.

**Find the least possible total travel time of all teams**, choosing both the venue and the express road in the best way.

Write the function `leastTravel(n, teams, roads)` (in Python and C: `least_travel`).
