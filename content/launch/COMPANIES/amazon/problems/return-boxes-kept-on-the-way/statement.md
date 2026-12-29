Boxes move up a tree of depots towards the main depot, and each depot keeps what fits. Depot `1` is the main depot. Every other depot `i` has one road to its **parent** `parent[i]`, `dist[i]` km long. A parent may have a bigger number than its child.

Depot `i` holds `have[i]` boxes and has room for `room[i]` boxes. Boxes only move towards depot `1`.

A depot waits until all its children have sent their boxes. It keeps as many of its own and received boxes as fit in its room, and sends **all the others** to its parent in vans. One van carries at most `k` boxes and drives this road once. The vans of one depot are filled together, so the fewest vans are used. Empty room cannot be used by boxes that are not at that depot or below it.

The boxes that do not fit at depot `1` are **left outside**.

**Find the total distance driven by all vans, and the number of boxes left outside depot `1`.** Only the way to the parent is counted.

Write the function `moveReturns(n, k, parent, dist, have, room)` (in Python and C: `move_returns`) that returns these two numbers.
