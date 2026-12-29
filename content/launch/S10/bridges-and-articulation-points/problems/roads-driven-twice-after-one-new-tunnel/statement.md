For each proposal, find how many old roads a truck must still use both ways on a round trip.

- There are `n` villages and `m` two-way roads, all connected. Two villages may have more than one road.
- A truck goes from `a` to `b` and later comes back. It may choose both routes freely, and wants to repeat as few roads as possible.
- There are `q` proposals `a b x y`: **if one new tunnel were dug between `x` and `y`, what is the smallest number of old roads the truck must use both ways?**
- Each proposal starts from the map without any new tunnel. The tunnel is not counted, even if used both ways.

Write the function `doubledRoads(n, roads, plans)` (in Python and C: `doubled_roads`). It returns one number for each proposal.
