A brick yard has `n` kilns. They are joined by `n - 1` paths, so there is exactly one route between any two kilns. Every kiln `i` except kiln `1` has a path to the kiln `parent[i]`. Two kilns with a path between them are **neighbours**.

If kiln `i` is lit tonight, it bakes `bricks[i]` bricks. A lit kiln can bear the smoke of one other fire, but not two. So **every lit kiln may have at most one lit neighbour**.

**Find the largest number of bricks that can be baked tonight.**

Write the function `mostBricks(n, parent, bricks)` (in Python and C: `most_bricks`) that returns this number.
