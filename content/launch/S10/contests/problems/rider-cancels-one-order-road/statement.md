Cancel exactly one order so that the ride is as short as possible.

- A rider starts at position `0` on a straight road.
- There are `n` customers. Customer `i` is at position `x[i]`; negative is left of the start, positive is right.
- The rider carries all the food at once and may finish anywhere. Riding 1 unit of road costs 1 unit of distance.
- Before starting, **exactly one** order is cancelled, whichever the rider likes. All other `n - 1` customers must be visited.

**Find the smallest distance to ride.**

Write the function `shortestRide(x)` (in Python and C: `shortest_ride`) that returns this distance.
