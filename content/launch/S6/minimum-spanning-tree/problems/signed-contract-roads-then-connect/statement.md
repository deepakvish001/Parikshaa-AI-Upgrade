After the rains, `m` broken roads between `n` villages can be repaired. For some of them the district has **already signed a contract**. Every signed road will be repaired and paid for, even if it is not really needed.

You may choose any of the other roads to repair too. At the end, every village must be reachable from every other village through repaired roads.

**Find the smallest total amount the district pays**, counting the signed roads as well. If all villages cannot be connected even with every road, the answer is `-1`.

Write the function `totalRepair(n, roads)` (in Python and C: `total_repair`) that returns this amount.
