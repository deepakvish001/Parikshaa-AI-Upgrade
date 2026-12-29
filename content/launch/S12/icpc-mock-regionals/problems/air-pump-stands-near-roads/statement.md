**Choose junctions for air pump stands so that every road has at least one of its two ends near a pump. Find the smallest total cost.**

- There are `n` junctions joined by `n - 1` two-way roads, so there is exactly one way between any two.
- Road `i - 1` joins junction `i` and junction `parent[i]`.
- A stand at junction `v` costs `cost[v]`.
- A junction is **near** a pump if it has a stand or a neighbouring junction has one.

Write the function `cheapestStands(n, cost, parent)` (in Python and C: `cheapest_stands`) that returns this cost.
