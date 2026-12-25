There are `n` villages and `m` two-way roads, and every village can reach every other. Two villages may be joined by more than one road.

A supply truck drives from village `a` to village `b` and later comes back. The drivers want the trip back to repeat as few of the roads of the trip there as possible. They may choose both routes freely.

The government has `q` separate proposals. Each proposal is four villages `a b x y`: **if one new tunnel were dug between `x` and `y`, what is the smallest number of old roads that the truck must still use both ways, going from `a` to `b` and back?**

Proposals do not add up: each one starts from the map without any new tunnel. The new tunnel is not counted, even if the truck uses it both ways.

Write the function `doubledRoads(n, roads, plans)` (in Python and C: `doubled_roads`). It returns one number for each proposal.
