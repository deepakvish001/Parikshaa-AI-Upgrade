**Build one new road. Find the smallest possible risk of the district after building, and the number of unordered village pairs `{a, b}` where building it gives that smallest risk.**

- There are `n` villages and `m` two-way roads. Every village can reach every other one. Two villages may be joined by more than one road.
- The **risk** of a road is the number of unordered pairs of villages that could no longer reach each other if only that road were closed.
- The risk of the district is the sum of the risks of all its roads.
- The new road joins two different villages. A road may already exist between them. The new road also counts in the sum.

Write the function `bestRoad(n, roads)` (in Python and C: `best_road`) that returns these two numbers.
