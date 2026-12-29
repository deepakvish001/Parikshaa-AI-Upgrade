Parcel `i` on a belt has product code `code[i]`. **Find the shortest good stretch**: return its length and the position of its first parcel (positions start at 1).

- A product is **checkable** in a stretch if at least `m` parcels of it are inside.
- The stretch is good if **at least `k` different products** are checkable.
- If several good stretches have the shortest length, take the one that starts first.
- If there is no good stretch, the answer is `-1`.

Write the function `auditStretch(n, k, m, code)` (in Python and C: `audit_stretch`). Return the length and the start, or in the impossible case the length `-1`.
