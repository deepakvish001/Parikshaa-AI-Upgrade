A strip has `n` tiles, and tile `i` has colour code `colour[i]`. Each of `q` questions names section A starting at tile `a` and section B starting at tile `b`, both with `len` tiles. Only the **number of tiles of each colour** matters, not their order. The sections may overlap.

**Answer every question:**

- `0 0` if the two sections already have the same number of tiles of every colour.
- `x y` if changing exactly one tile of A from colour `x` to a different colour `y` makes the collections equal.
- `-1 -1` otherwise.

Write the function `changedTiles(colour, queries)` (in Python and C: `changed_tiles`).
