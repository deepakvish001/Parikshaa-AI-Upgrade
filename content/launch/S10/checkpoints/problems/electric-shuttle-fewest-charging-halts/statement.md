For each trip, find the fewest times the shuttle must charge on the way.

- There are `n` stops and `n - 1` two-way roads, so one route exists between any two stops. Each road has a length in metres.
- The shuttle drives at most `r` metres on a full battery. It charges only at a stop, filling the battery fully. No road is longer than `r`.
- There are `q` trips. Each starts at stop `a` with a full battery and drives the route to stop `b`.

**For each trip, find the smallest number of charges.**

Write the function `chargeCounts(n, r, parent, length, queries)` (in Python and C: `charge_counts`) that returns one number per trip.
