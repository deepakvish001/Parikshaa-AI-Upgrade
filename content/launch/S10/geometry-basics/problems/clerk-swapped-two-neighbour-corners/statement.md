Find which swap of two neighbouring entries turns a list of polygon corners into a simple polygon.

The list gives the corners in order around the boundary. A **simple polygon** means: two sides that are not next to each other have no common point, and two neighbouring sides have only their shared corner in common.

At most **one** pair of neighbouring entries was exchanged. The last and first entries also count as neighbours.

**Return:**

- `0` if the list is already a simple polygon.
- Otherwise the smallest `k` such that exchanging entries `k` and `k+1` gives a simple polygon (`k = n` means entries `n` and `1`).
- `-1` if no such exchange works.

Write the function `swappedPair(x, y)` (in Python and C: `swapped_pair`). Entries are numbered from 1.
