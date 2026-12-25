A water tanker gives a token to each house in a queue. The tokens have different numbers, and they arrive one by one in the order `a[1], a[2], ..., a[n]`.

A helper pins them on a board shaped like a tree. The first token is the top. Every later token starts at the top. If it is smaller than the token there it goes left, otherwise right, until it finds an empty place. It is pinned there.

After pinning a token, the helper stands beside it. To pin the next one, he must walk from the previous token to the new one **along the links of the tree**, one step per link.

**Find the total number of steps of these `n - 1` walks.** The walk is measured in the tree after the new token is pinned.

Write the function `totalWalk(n, a)` (in Python and C: `total_walk`) that returns the total.
