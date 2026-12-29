**Find the total number of steps of the `n - 1` walks between consecutive tokens.**

- Tokens with different numbers arrive in the order `a[1], a[2], ..., a[n]` and are pinned on a tree-shaped board.
- The first token is the top. Every later token starts at the top: if it is smaller than the token there it goes left, otherwise right, until it finds an empty place.
- After pinning a token, the helper stands beside it. For the next one he walks from the previous token to the new one **along the links of the tree**, one step per link.
- The walk is measured in the tree after the new token is pinned.

Write `totalWalk(n, a)` (in Python and C: `total_walk`) that returns the total.
