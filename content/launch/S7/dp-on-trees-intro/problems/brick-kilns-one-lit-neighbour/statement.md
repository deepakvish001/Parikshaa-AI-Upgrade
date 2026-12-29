Choose nodes of a tree with the largest total, where each chosen node may have at most one chosen neighbour.

There are `n` kilns joined by `n - 1` paths, so there is exactly one route between any two kilns. Every kiln `i` except kiln `1` has a path to the kiln `parent[i]`. Two kilns with a path between them are **neighbours**.

A lit kiln `i` bakes `bricks[i]` bricks. **Every lit kiln may have at most one lit neighbour.**

**Return the largest number of bricks that can be baked.**

Write the function `mostBricks(n, parent, bricks)` (in Python and C: `most_bricks`) that returns this number.
