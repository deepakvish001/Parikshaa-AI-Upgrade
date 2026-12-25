A conservation room keeps one long row of palm-leaf folios. The folio at place `i` has `a_i` lines of writing. The conservator does three kinds of work, one after another:

- `1 l r p`: lift the folios at places `l` to `r` as one block. The others close the gap. Put the block back, in the same order, right after the first `p` folios of what remained (`p = 0` means at the front).
- `2 l r`: turn the block at places `l` to `r` over, so its folios come in the opposite order.
- `3 l r`: check the block at places `l` to `r`. Add the lines of its 1st folio, subtract the 2nd, add the 3rd, subtract the 4th, and so on.

Places always mean places in the row **as it is at that moment**.

**For every work of kind `3`, find its tally.** Write the function `alternatingReadings(a, ops)` (in Python and C: `alternating_readings`) that returns the tallies in order.
