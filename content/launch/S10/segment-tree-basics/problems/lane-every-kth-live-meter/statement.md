Under updates, total the readings of the `k`-th, `2k`-th, `3k`-th, … connected meter between `l` and `r`.

`n` meters stand in a row, and meter `i` shows the reading `r[i]`. At the start every meter is connected. The number `k` is fixed.

There are `q` events, in order:
- `1 i 0`: meter `i` is switched over: connected gets cut, cut gets connected. Its reading is kept.
- `2 i x`: the reading of meter `i` becomes `x`. It stays connected or cut.
- `3 l r`: walk from meter `l` to meter `r`, counting **only the connected meters**, from 1 again at each walk. Audit the `k`-th, the `2k`-th, the `3k`-th meter counted, and so on.

**For each event of type 3, print the total reading of the audited meters.** With fewer than `k` connected meters it is `0`.

Write the function `inspectionTotals(k, reading, events)` (in Python and C: `inspection_totals`) that returns these totals in order.
