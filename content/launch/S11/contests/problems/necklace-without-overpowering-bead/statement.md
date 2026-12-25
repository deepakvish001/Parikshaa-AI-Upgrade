Jeweller Kabir has a design of `n` gold beads joined by `n - 1` links, all in one piece. Bead `i` weighs `w[i]` milligrams.

To make a necklace he picks two different beads and takes the whole path between them: the two ends and every bead in between. The path from `u` to `v` and the path from `v` to `u` are the same necklace.

A necklace is **balanced** if its heaviest bead weighs **strictly less** than all its other beads together. If two beads tie for heaviest, only one of them is counted as "the heaviest" and the other is among the rest.

**Count the balanced necklaces.**

Write the function `balancedPaths(n, w, links)` (in Python and C: `balanced_paths`) that returns this count.
