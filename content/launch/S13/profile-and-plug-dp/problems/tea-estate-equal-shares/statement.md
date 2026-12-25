A tea estate in Munnar is a grid of `n` rows and `m` columns. Each cell is a **bed** of tea (`.`) or a **rock** (`#`). A family wants to divide all beds into shares.

- Every bed is in exactly one share.
- Every share has exactly `k` beds.
- Every share is **connected**: inside it you can go from any bed to any other through beds of the same share that are side by side in a row or in a column.

Between two beds that are side by side and in different shares, a fence must be built. Each such place has its own fence price. No fence is needed next to a rock or at the edge of the estate.

**Find the smallest total price of the fences.** If the estate cannot be divided like this, the answer is `-1`.

Write the function `fenceCost(n, m, k, estate, right, down)` (in Python and C: `fence_cost`) that returns this price. `right[i][j]` is the fence price between cells `(i, j)` and `(i, j + 1)`, and `down[i][j]` is the price between cells `(i, j)` and `(i + 1, j)`. Prices next to rocks are given too, but they are never paid.
