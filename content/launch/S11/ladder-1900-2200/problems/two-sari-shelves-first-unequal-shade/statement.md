A shelf has `n` saris, and the sari at position `i` has shade code `shade[i]`. Each of `q` checks names two stretches, `l1..r1` and `l2..r2`. **For each check, find the smallest shade code whose number of saris differs between the two stretches.** Report that code, and the count in the first stretch minus the count in the second.

- The two stretches are **twins** when every shade has the same number of saris in both. Then report `0 0`. The order of the saris does not matter.
- The stretches may overlap and may have different lengths.

Write the function `firstMismatch(n, shade, checks)` (in Python and C: `first_mismatch`) that returns one pair for each check.
