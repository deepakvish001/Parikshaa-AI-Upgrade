A scroll is a row of marks `(` and `)`. Process these events:

- `1 l r`: the strip with marks `l` to `r` is turned: its marks come in the opposite order, and each is mirrored, `(` becomes `)` and `)` becomes `(`.
- `2 l r p`: cut out the marks `l` to `r` and put them back right after the first `p` of the remaining marks.
- `3 l r`: in marks `l` to `r` every `(` becomes `)` and every `)` becomes `(`. Their order stays.
- `4 l r`: report the **fewest marks to change** (from `(` to `)` or back) so that the passage from `l` to `r` alone is properly paired, or `-1` if no changes can do it. The scroll is not changed.

Properly paired means like correct brackets: every `(` closes later by its own `)`.

**Answer every event of kind `4`.** Write the function `pairingRepairs(a, ops)` (in Python and C: `pairing_repairs`) that returns the answers in order.
