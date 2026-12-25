The airport has `n` shuttle stops joined by `n - 1` two-way roads, so there is exactly one route between any two stops. Each road has a length in metres.

An electric shuttle can drive at most `r` metres on a full battery. It can charge only at a stop, and charging fills the battery completely. No single road is longer than `r`.

You get `q` trips. In each trip the shuttle starts at stop `a` with a full battery and drives the route to stop `b`.

**For each trip, find the smallest number of times the shuttle must charge on the way.**

Write the function `chargeCounts(n, r, parent, length, queries)` (in Python and C: `charge_counts`) that returns one number for each trip.
