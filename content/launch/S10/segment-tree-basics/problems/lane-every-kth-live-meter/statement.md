A lane has `n` electricity meters in a row, and meter `i` shows the reading `r[i]`. At the start every meter is connected. An inspector has a fixed number `k`.

You get `q` events, in order:
- `1 i 0`: meter `i` is switched over: a connected meter gets cut, a cut meter gets connected again. Its reading is kept.
- `2 i x`: the reading of meter `i` becomes `x`. It stays connected or cut, as it was.
- `3 l r`: the inspector walks from meter `l` to meter `r` and counts **only the connected meters**, starting again from 1 at this walk. He audits the `k`-th, the `2k`-th, the `3k`-th meter he counts, and so on.

**For each event of type 3, print the total reading of the meters he audits.** If he counts fewer than `k` connected meters, the total is `0`.

Write the function `inspectionTotals(k, reading, events)` (in Python and C: `inspection_totals`) that returns these totals in order.
