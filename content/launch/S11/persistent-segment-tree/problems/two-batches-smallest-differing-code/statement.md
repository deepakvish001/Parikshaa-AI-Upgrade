The State Archive has `n` files standing in a row. File `i` carries the subject code `a[i]`. Many files can carry the same code.

A **batch** is the group of files from position `l` to position `r`. The order inside a batch does not matter; only how many files of each code it has.

You are asked to compare two batches, `l1..r1` and `l2..r2`, `q` times. The two batches may overlap and may have different sizes.

**For every comparison, find the smallest code whose number of files is not the same in the two batches, and report that code with its two counts.** If every code has the same count in both batches, report `-1`.

Write the function `firstDifference(n, a, q, l1, r1, l2, r2)` (in Python and C: `first_difference`) that returns one triple `(code, c1, c2)` per comparison, where `c1` and `c2` are the counts in the first and second batch, and `(-1, 0, 0)` when the batches are alike.
