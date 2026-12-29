`n` gold beads are joined by `n - 1` links, all in one piece. Bead `i` weighs `w[i]` milligrams. **Count the balanced necklaces.**

- A necklace is the whole path between two different beads: both ends and every bead in between.
- The path from `u` to `v` and from `v` to `u` are the same necklace.
- It is **balanced** if its heaviest bead weighs **strictly less** than all its other beads together. If two beads tie for heaviest, only one is counted as "the heaviest" and the other is among the rest.

Write the function `balancedPaths(n, w, links)` (in Python and C: `balanced_paths`) that returns this count.
