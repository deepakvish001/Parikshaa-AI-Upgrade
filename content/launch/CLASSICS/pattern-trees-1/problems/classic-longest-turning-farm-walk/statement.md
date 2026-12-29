Find the longest downward path in a binary tree that turns the other way at every step. From every junction there is at most one path to the **left** and one to the **right**, and the gate is the root.

The walk goes **downward**: left, right, left, ... or right, left, right, ... It may start at **any** junction, take either side first, and stop anywhere.

**Find the largest number of steps in such a walk.** One step is one path between two junctions. Write `longestZigzag(n, left, right)` (in Python and C: `longest_zigzag`): junction `1` is the gate, `left[i]` and `right[i]` are the junctions below `i`, `0` for none. The tree can be very deep.
