`n` files stand in a row, and file `i` carries subject code `a[i]`; many files can carry the same code. A **batch** is the files from position `l` to position `r`, and only the number of files of each code in it matters.

**For each of `q` comparisons of batches `l1..r1` and `l2..r2`, find the smallest code whose number of files is not the same in the two batches, and report that code with its two counts.** If every code has the same count in both, report `-1`. The batches may overlap and may have different sizes.

Write the function `firstDifference(n, a, q, l1, r1, l2, r2)` (in Python and C: `first_difference`) that returns one triple `(code, c1, c2)` per comparison, where `c1` and `c2` are the counts in the first and second batch, and `(-1, 0, 0)` when the batches are alike.
