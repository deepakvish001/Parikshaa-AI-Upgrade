Sharma ji runs the canteen of Rajendra Hostel. Every morning he fills a board of `r` rows and `c` columns with small letter tiles, one lowercase letter per cell. Then the students play a game: they call out the name of a dish, and the first one to find it on the board gets a free cup of chai.

A word is **found** if you can trace it as a **trail** of cells:

- Start on any cell that holds the first letter.
- Each next letter must be in a cell that is a **side neighbour** of the cell before it: up, down, left or right. Corner (diagonal) neighbours do not count.
- **No cell may be used twice** in one trail.

For example, on this board

```text
chai
pohe
dosa
```

the word `poha` is found: `p`, `o` and `h` in the middle row, then up to the `a` in the top row. The word `hoho` is not found. The two `h`s and the `o` between them are fine, but the second `o` would have to be the same cell as the first one, or a corner neighbour of the last `h`.

**For each word, print `YES` if it can be traced on the board, and `NO` if it cannot.** Each word is checked on the original board; the words do not change it.

Write it as a recursive function `traceFrom(grid, word, k, i, j)` (in Python and C: `trace_from`; the starter shows the exact parameters in your language). It answers: can `word[k..]`, the word from letter `k` on, be traced starting at cell `(i, j)`? It returns false at once if the cell is outside the board or does not hold `word[k]`. To stop a cell from being used twice, it **writes `#` into the cell** before it tries the 4 neighbours for `word[k + 1]`, and **writes the letter back** afterwards. A second function `hasTrail(grid, word, have)` (in Python and C: `has_trail`) first checks that the board has every letter of the word often enough (`have` counts the letters of the board), and then tries every cell as the start.
