A food delivery rider waits at a kitchen at position `0` on a long straight road. There are `n` customers. Customer `i` lives at position `x[i]`; negative positions are to the left of the kitchen, positive ones to the right. The rider carries all the food at once, starts at the kitchen and may finish anywhere. Riding 1 unit of road costs 1 unit of distance.

Just before the start, the rider may cancel **exactly one** order, and can choose which one. All the other `n - 1` customers must be visited.

**Find the smallest distance the rider has to ride.**

Write the function `shortestRide(x)` (in Python and C: `shortest_ride`) that returns this distance.
