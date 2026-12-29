Place bridge supports so that every gap is between `L` and `R`, at the smallest cost and then with the fewest gaps.

A bridge is `n` metres long. A support must stand at metre `0` and at metre `n`, and these two are free. At each metre `i` from `1` to `n − 1` you may build one more support, for `cost[i]` rupees.

The distance between two neighbouring supports is a **span**. Every span must be **at least `L` and at most `R`** metres.

**Return the smallest total cost. Among all cheapest plans, also return the fewest spans.**

Write the function `buildBridge(n, L, R, cost)` (in Python and C: `build_bridge`) that returns the cost and the number of spans. If no plan exists, return cost `-1`.
