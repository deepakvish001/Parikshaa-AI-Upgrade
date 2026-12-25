Parcels move on a conveyor belt. Parcel `i` carries the product code `code[i]`. A quality team wants to pull out one unbroken stretch of the belt and check it.

A product is **checkable** in a stretch if at least `m` parcels of that product are inside it. The stretch is good if **at least `k` different products** are checkable.

**Find the shortest good stretch.** Return its length and the position of its first parcel (positions start at 1). If several good stretches have the shortest length, take the one that starts first. If there is no good stretch, the answer is `-1`.

Write the function `auditStretch(n, k, m, code)` (in Python and C: `audit_stretch`). Return the length and the start, or in the impossible case the length `-1`.
