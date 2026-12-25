The State Archive keeps old accounts on `n` shelves in a row. Shelf `i` shows a **gain** `g[i]` rupees, which is negative for a loss. Its seal opens in the year `y[i]`: in year `Y` the shelf is **open** when `y[i] ≤ Y`.

A historian may copy one **block**: one or more neighbouring shelves, all of them open. A sealed shelf cannot be skipped over, so a block never contains one.

You are asked `q` separate questions `l r Y`.

**For every question, find the largest total gain of a block that lies inside shelves `l..r` in year `Y`.** A block must have at least one shelf, so the answer can be negative. If no shelf in `l..r` is open, report `NONE`.

Write the function `bestBlock(n, g, y, q, l, r, year)` (in Python and C: `best_block`) that returns, for every question, the pair `(ok, best)`: `ok` is `1` when some shelf is open, and `best` is the answer; otherwise the pair is `(0, 0)`.
