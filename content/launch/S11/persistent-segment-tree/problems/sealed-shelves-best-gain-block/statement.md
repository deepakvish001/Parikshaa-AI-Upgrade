`n` shelves stand in a row; shelf `i` shows a gain `g[i]` rupees (negative for a loss), and in year `Y` it is **open** when `y[i] ≤ Y`. A **block** is one or more neighbouring shelves, all open; a sealed shelf cannot be skipped over.

**For each of `q` questions `l r Y`, find the largest total gain of a block that lies inside shelves `l..r` in year `Y`.** A block has at least one shelf, so the answer can be negative. If no shelf in `l..r` is open, report `NONE`.

Write the function `bestBlock(n, g, y, q, l, r, year)` (in Python and C: `best_block`) that returns, for every question, the pair `(ok, best)`: `ok` is `1` when some shelf is open, and `best` is the answer; otherwise the pair is `(0, 0)`.
