A bicycle city has `n` junctions joined by `n - 1` two-way roads, so there is exactly one way between any two junctions. Road `i - 1` joins junction `i` and junction `parent[i]`.

The city puts air pump stands at some junctions. A stand at junction `v` costs `cost[v]`. A junction is **near** a pump if it has a stand or a neighbouring junction has one.

The rule is: **every road must have at least one of its two ends near a pump**. **Find the smallest total cost of the stands.**

Write the function `cheapestStands(n, cost, parent)` (in Python and C: `cheapest_stands`) that returns this cost.
