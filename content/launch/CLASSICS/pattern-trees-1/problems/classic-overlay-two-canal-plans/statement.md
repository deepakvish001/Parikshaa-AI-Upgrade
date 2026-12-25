On Harpal's farm, water starts at the pump and flows through small canals. At every point a canal can split into a **left** branch and a **right** branch, so a plan of the canals is a binary tree. Each point of a plan stores a number: the change in seed bags needed there.

Harpal has two plans. He lays one over the other, pump on pump, left on left and right on right. **Build the merged tree:** where both plans have a point, the new number is the sum of the two numbers. Where only one plan has a point, keep that point with its number (and everything below it).

All nodes of both trees are kept in the same arrays `val`, `left`, `right`, where `0` means no node. Write `mergeTrees(val, left, right, a, b)` (in Python and C: `merge_trees`): `a` and `b` are the roots of the two trees (`0` for an empty tree), and it returns the root of the merged tree. You may change the arrays. A tree can be very deep.
