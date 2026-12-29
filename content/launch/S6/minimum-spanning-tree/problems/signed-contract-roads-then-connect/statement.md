Some roads must be repaired no matter what. Find the smallest total amount that connects all `n` villages.

- There are `m` broken roads that can be repaired.
- For some of them the district has **already signed a contract**. Every signed road is repaired and paid for, even if it is not needed.
- You may repair any of the other roads too.
- At the end, every village must be reachable from every other village through repaired roads.

**Return the smallest total the district pays**, counting the signed roads. If all villages cannot be connected even with every road, the answer is `-1`.

Write the function `totalRepair(n, roads)` (in Python and C: `total_repair`) that returns this amount.
