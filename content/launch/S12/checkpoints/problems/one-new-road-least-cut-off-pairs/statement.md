A hill district has `n` villages and `m` two-way roads. Right now every village can reach every other one. Two villages may be joined by more than one road.

The **risk** of a road is the number of unordered pairs of villages that could no longer reach each other if only that road were closed. The risk of the district is the sum of the risks of all its roads.

The panchayat will build exactly one new road between two different villages. A road may already exist between them. The new road also counts in the sum.

**Find the smallest possible risk of the district after building, and the number of unordered pairs of villages `{a, b}` where building the new road gives that smallest risk.**

Write the function `bestRoad(n, roads)` (in Python and C: `best_road`) that returns these two numbers.
