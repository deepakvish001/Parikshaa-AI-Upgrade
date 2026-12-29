Lay one binary tree over another and add the values where they meet. At every point a canal can split into a **left** and a **right** branch, and each point stores a number.

The two trees are laid root on root, left on left and right on right. **Build the merged tree:** where both have a point, the new number is the sum of the two numbers. Where only one has a point, keep that point with its number (and everything below it).

All nodes of both trees are kept in the same arrays `val`, `left`, `right`, where `0` means no node. Write `mergeTrees(val, left, right, a, b)` (in Python and C: `merge_trees`): `a` and `b` are the roots of the two trees (`0` for an empty tree), and it returns the root of the merged tree. You may change the arrays. A tree can be very deep.
