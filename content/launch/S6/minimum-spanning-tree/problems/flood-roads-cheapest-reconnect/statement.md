Find the smallest total cost of road repairs after which every village can be reached from every other village, directly or through other villages.

- There are `n` villages and `m` roads that can be repaired. All roads are broken now.
- Road `i` joins villages `u` and `v`, can be used both ways, and costs `c` rupees to repair.
- Two villages may have more than one road between them.

**Return that smallest cost.** If it cannot be done even by repairing all roads, return `-1`.

Write the function `minRepair(n, roads)` (in Python and C: `min_repair`) that returns this cost.
