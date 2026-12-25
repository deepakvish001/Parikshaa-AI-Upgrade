An exporter of aquarium fish sends boxes of live fish from its farm, station `1`, to the airport, station `n`, through other stations.

It owns `m` one-way links. Link `u v c` can carry at most `c` boxes from station `u` to station `v` in one night. There are also `k` more one-way links that belong to hired carriers. Their routes `u v` never change, but how many boxes each of them can take is offered anew every night.

Boxes may be split over different routes. Every box that reaches a station in the middle must also leave it the same night.

You are given `q` nights. Night `j` lists `k` numbers: the capacities of the hired links, in order. **For every night, find the largest number of boxes that can reach the airport.** The nights are independent.

Write the function `fishPerNight(n, links, hired, nights)` (in Python and C: `fish_per_night`) that returns the `q` answers.
