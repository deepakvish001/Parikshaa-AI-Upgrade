**Find the smallest distance a rider must ride to hand a hamper to each of `k` junctions.**

- There are `n` junctions and `n - 1` lanes, so there is exactly one route between any two junctions.
- She starts at the shop, junction `1`, and may visit the junctions in any order.
- Her ride **ends at the last hamper**; she does not return.

Write `shortestRide(n, parent, length, drops)` (in Python and C: `shortest_ride`) that returns the distance.
