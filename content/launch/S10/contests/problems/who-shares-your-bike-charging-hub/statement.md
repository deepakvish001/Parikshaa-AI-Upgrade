Open and close hubs on a tree, and count who shares a hub.

- `n` junctions form a tree rooted at junction `1`. Every other junction `i` has a parent `p_i`, towards the root.
- The **zone** of `v` is `v` with all junctions whose way to the root passes through `v`.
- A bike charges at the **first open hub on its way to the root**, counting its own junction. If none is open on the way, it has no hub. At the start no hub is open.

Handle `q` events in order:

- `1 v`: the hub at `v` changes: closed opens, open closes.
- `2 v`: **count the junctions in the zone of `v` whose bikes charge at the same hub as a bike at `v`.** If a bike at `v` has no hub, count those in the zone with no hub.

Write the function `sharedHub(n, parent, events)` (in Python and C: `shared_hub`) that returns the answers of the type `2` events, in order.
