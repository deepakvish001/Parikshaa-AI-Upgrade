Power lines fail one after another. **After each failure, report how many unordered pairs of substations are cut off** (no chain joins them), **and the sum of the losses of all pairs that are still joined.**

- There are `n` substations and `m` two-way lines, numbered `1` to `m` in input order, each with a loss.
- The loss between two substations is the smallest sum of losses over any chain of working lines.
- `q` different lines fail, one by one, and stay broken.

Write `stormReport(n, lines, failed)` (in Python and C: `storm_report`) that returns the two numbers for each failure, in order.
