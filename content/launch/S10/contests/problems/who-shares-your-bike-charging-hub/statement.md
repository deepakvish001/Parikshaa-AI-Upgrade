The roads of a delivery company form a tree of `n` junctions, rooted at the depot, junction `1`. Every other junction `i` has a parent `p_i`, the next junction on the way to the depot. The **zone** of a junction `v` is `v` together with all junctions whose way to the depot passes through `v`.

A charging hub can be open at a junction. A bike charges at the **first open hub on its way to the depot**, counting its own junction. If there is no open hub on the whole way, the bike has no hub. At the start no hub is open.

Handle `q` events, in order:

- `1 v`: the hub at junction `v` changes. A closed hub opens, and an open hub closes.
- `2 v`: **count the junctions in the zone of `v` whose bikes charge at the same hub as a bike at `v`.** If a bike at `v` has no hub, count the junctions in the zone of `v` that have no hub.

Write the function `sharedHub(n, parent, events)` (in Python and C: `shared_hub`) that returns the answers of the type `2` events, in order.
