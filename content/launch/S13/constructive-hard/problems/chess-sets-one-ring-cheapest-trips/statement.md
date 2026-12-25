A district has `n` chess clubs and `n` two-way roads. You can go from any club to any other by road, so the map has exactly **one ring** of roads, and the rest hangs from it like branches.

Club `i` has `a[i]` chess sets now and must have exactly `b[i]` sets before the tournament. The two totals are equal.

One **trip** takes one or more sets along one road, from a club to a club next to it. A tempo carries any number of sets, but the club must have them at that moment. Every trip on road `j` costs `c[j]` rupees, whatever it carries and in either direction. Trips happen one after another.

**Print a list of trips, in order, that gives every club exactly `b[i]` sets for the smallest total cost.**

Write the function `cheapestTrips(n, a, b, roads)` (in Python and C: `cheapest_trips`) that returns the trips.
