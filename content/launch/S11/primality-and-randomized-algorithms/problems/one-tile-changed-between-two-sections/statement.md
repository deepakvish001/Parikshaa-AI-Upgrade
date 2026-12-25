A tile layer has a long strip of `n` tiles in a row. Tile `i` has a colour code `colour[i]`. He asks `q` questions. Each question names two sections of the same length: section A starts at tile `a`, section B starts at tile `b`, and both have `len` tiles. The sections may overlap.

Only the **number of tiles of each colour** matters, not their order. He wants to know if the collection of section A turns into the collection of section B by changing **the colour of at most one tile**.

**Answer every question:**

- `0 0` if the two sections already have the same number of tiles of every colour.
- `x y` if changing exactly one tile of A from colour `x` to a different colour `y` makes the collections equal.
- `-1 -1` otherwise.

Write the function `changedTiles(colour, queries)` (in Python and C: `changed_tiles`).
