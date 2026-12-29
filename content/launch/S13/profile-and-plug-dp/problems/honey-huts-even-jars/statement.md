**Find the smallest total price of roads so that every group holds an even number of jars, or `-1`.** A farm has `n` rows of `m` huts; hut `(i, j)` holds `jars[i][j]` jars.

Roads can be built between huts side by side in a row or column, each with its own price; some cannot be built. Huts connected by built roads form a **group**; a hut without roads is its own group.

Write `roadCost(n, m, jars, right, down)` (in Python and C: `road_cost`) that returns this price. `right[i][j]` is the price of the road between `(i, j)` and `(i, j + 1)`, `down[i][j]` between `(i, j)` and `(i + 1, j)`, and `-1` means the road cannot be built.
