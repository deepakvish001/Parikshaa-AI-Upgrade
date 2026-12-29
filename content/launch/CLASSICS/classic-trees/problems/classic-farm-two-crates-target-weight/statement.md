**Find two different nodes of a binary search tree whose weights add to `k`.** If several pairs work, take the pair that has the smallest lighter weight.

All weights in the left subtree of a node are smaller than the node's weight, and all in the right subtree are larger. No two nodes have the same weight.

Write the function `twoCrates(n, val, left, right, k)` (in Python and C: `two_crates`) that returns the two weights, lighter first, or `0 0` if no pair exists.
