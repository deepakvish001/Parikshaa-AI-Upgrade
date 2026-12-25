A scroll in a conservation room is a row of marks. A mark `(` opens a quotation and a mark `)` closes one. The scroll is being cut and stitched again, and these things happen:

- `1 l r`: the strip with marks `l` to `r` is stitched back **from the other side**. Its marks come in the opposite order, and each mark is mirrored: `(` reads as `)` and `)` reads as `(`.
- `2 l r p`: cut out the marks `l` to `r` and stitch them back right after the first `p` of the remaining marks.
- `3 l r`: the ink of marks `l` to `r` is redrawn wrongly: every `(` becomes `)` and every `)` becomes `(`. Their order stays.
- `4 l r`: a scholar reads the passage from mark `l` to mark `r`. Report the **fewest marks to change** (from `(` to `)` or back) so that this passage alone is properly paired, or `-1` if no changes can do it. The scroll itself is not changed.

A passage is properly paired when every `(` closes later by its own `)`, like correct brackets.

**Answer every event of kind `4`.** Write the function `pairingRepairs(a, ops)` (in Python and C: `pairing_repairs`) that returns the answers in order.
