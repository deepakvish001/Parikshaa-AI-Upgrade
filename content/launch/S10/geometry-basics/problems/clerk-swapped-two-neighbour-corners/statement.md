A clerk copied the corners of a garden plot from an old register, going around the boundary. A true boundary is a **simple polygon**: two sides that are not next to each other have no common point at all, and two neighbouring sides have only their shared corner in common.

The clerk may have made **one** mistake: exchanging two entries that are next to each other in the list. The last entry and the first entry also count as next to each other.

**Find which exchange repairs the list.** Return:

- `0` if the list as written is already a simple polygon.
- Otherwise the smallest `k` such that exchanging entries `k` and `k+1` gives a simple polygon (`k = n` means entries `n` and `1`).
- `-1` if no such exchange works.

Write the function `swappedPair(x, y)` (in Python and C: `swapped_pair`) that returns this number. Entries are numbered from 1.
