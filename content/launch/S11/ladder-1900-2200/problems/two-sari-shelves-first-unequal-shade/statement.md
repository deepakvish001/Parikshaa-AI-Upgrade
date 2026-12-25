The store-room of a weavers' cooperative has one long shelf with `n` saris. The sari at position `i` has shade code `shade[i]`.

For a wedding, two bundles must be **twins**. A bundle is all the saris of a stretch of the shelf. Twins have, for every shade, the same number of saris. The order of the saris does not matter.

You are given `q` checks. Each check names two stretches, `l1..r1` and `l2..r2`. The stretches may overlap and may have different lengths.

**For each check, find the smallest shade code whose number of saris differs between the two stretches. Report that code, and the count in the first stretch minus the count in the second. If the stretches are twins, report `0 0`.**

Write the function `firstMismatch(n, shade, checks)` (in Python and C: `first_mismatch`) that returns one pair for each check.
