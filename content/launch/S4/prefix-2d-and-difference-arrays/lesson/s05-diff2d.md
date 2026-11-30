The same trick works on a grid. An update now says: "add `x` to every cell from `(r1, c1)` to `(r2, c2)`". In 1D you marked a start and a stop. In 2D you mark **4 corners** of a difference grid `d`:

- `d[r1][c1] += x`: start the block.
- `d[r1][c2+1] -= x`: stop it to the right.
- `d[r2+1][c1] -= x`: stop it below.
- `d[r2+1][c2+1] += x`: this cell was stopped twice, so add it back.

It is inclusion-exclusion again. Here are the 4 marks for a block from `(2, 2)` to `(3, 4)`:

| mark | c1 | c2 | c3 | c4 | c5 |
|---|---|---|---|---|---|
| r1 | . | . | . | . | . |
| r2 | . | +x | . | . | -x |
| r3 | . | . | . | . | . |
| r4 | . | -x | . | . | +x |

At the end, take the **2D prefix sum** of `d`. The `+x` spreads right and down from `(2, 2)`. The 2 minus marks cut it off after column 4 and after row 3, and the last `+x` repairs the area cut twice.

Each update is O(1) and the final pass is O(n·m), so `k` updates cost O(k + n·m) instead of up to O(k·n·m). `d` needs size `(n+2) × (m+2)`, so that `r2 + 1` and `c2 + 1` exist on the last row and column.

Take a courtyard of 4 × 5 tiles at Diwali. 3 families place diyas:

- 2 diyas on each tile from `(1, 1)` to `(2, 3)`.
- 3 diyas on each tile from `(2, 2)` to `(4, 4)`.
- 1 diya on each tile from `(3, 1)` to `(4, 5)`.

Tile `(2, 2)` is in the first 2 blocks, so it gets 2 + 3 = 5 diyas. Tile `(1, 4)` is in none.

**Worked example 3** marks the 3 blocks, prints `d`, then runs the 2D prefix in place and prints the diyas on every tile. Find the `+2` in row 3 of `d`: it is the corner fix of the first block, at `(2+1, 3+1)`.
