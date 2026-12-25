A mango farm records the weight of every crate in a **binary search tree**: all weights in the left subtree of a node are smaller than the node's weight, and all in the right subtree are larger. No two crates weigh the same. A small truck must carry **exactly two different crates** with total weight `k`.

**Find two different crates whose weights add to `k`.** If several pairs work, take the pair that has the smallest lighter crate.

Write the function `twoCrates(n, val, left, right, k)` (in Python and C: `two_crates`) that returns the two weights, lighter first, or `0 0` if no pair exists.
