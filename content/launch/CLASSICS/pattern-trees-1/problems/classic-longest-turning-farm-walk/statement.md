A fruit farm has paths that start at the gate and only go away from it. At every junction there is at most one path to the **left** and at most one to the **right**, so the junctions form a binary tree with the gate as root.

Meera wants to walk **downward** and turn the other way at every step: left, right, left, ... or right, left, right, ... She may start at **any** junction, take either side first, and stop whenever she likes.

**Find the largest number of steps in such a walk.** One step is one path between two junctions. Write `longestZigzag(n, left, right)` (in Python and C: `longest_zigzag`): junction `1` is the gate, `left[i]` and `right[i]` are the junctions below `i`, `0` for none. The tree can be very deep.
