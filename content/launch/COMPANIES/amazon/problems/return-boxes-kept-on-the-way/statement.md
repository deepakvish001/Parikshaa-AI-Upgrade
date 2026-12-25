A shop's depots form a tree. Depot `1` is the main depot. Every other depot `i` has one road to its **parent** depot `parent[i]`, and that road is `dist[i]` km long. Depot numbers are in no special order: a parent may have a bigger number than its child.

Tonight depot `i` holds `have[i]` return boxes and has shelf room for `room[i]` boxes. Boxes only move towards depot `1`.

A depot waits until all its children have sent their boxes. It then has its own boxes and the received ones. It keeps as many as fit in its room, and sends **all the others** to its parent in vans. One van carries at most `k` boxes and drives this road once. The vans of one depot are filled together, so the fewest vans are used. Room that stays empty at a depot can not be used by boxes that are not at it or below it.

Depot `1` has no parent. The boxes that do not fit there are **left outside**.

**Find the total distance driven by all vans, and the number of boxes left outside depot `1`.** Only the way to the parent is counted.

Write the function `moveReturns(n, k, parent, dist, have, room)` (in Python and C: `move_returns`) that returns these two numbers.
