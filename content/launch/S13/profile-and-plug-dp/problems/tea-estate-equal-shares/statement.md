**Find the smallest total fence price to divide all beds into connected shares of exactly `k` beds, or `-1`.** An estate is a grid of `n` rows and `m` columns. Each cell is a **bed** (`.`) or a **rock** (`#`).

- Every bed is in exactly one share.
- Every share has exactly `k` beds.
- Every share is **connected** through beds of the same share that are side by side.

Side-by-side beds in different shares need a fence, with its own price. No fence is needed next to a rock or at the edge.

Write `fenceCost(n, m, k, estate, right, down)` (in Python and C: `fence_cost`) that returns this price. `right[i][j]` is the fence price between `(i, j)` and `(i, j + 1)`, `down[i][j]` between `(i, j)` and `(i + 1, j)`. Prices next to rocks are given but never paid.
