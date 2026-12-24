A bridge of length `n` metres crosses a river. A support must stand at metre `0` and at metre `n`. At each metre `i` from `1` to `n − 1` you may build one more support, for `cost[i]` rupees. The two end supports are free.

The distance between two neighbouring supports is a **span**. Every span must be **at least `L` and at most `R`** metres: shorter spans block boats, longer spans bend.

**Find the smallest total cost. Among all cheapest plans, find the fewest spans.**

Write the function `buildBridge(n, L, R, cost)` (in Python and C: `build_bridge`) that returns the cost and the number of spans. If no plan exists, return cost `-1`.
