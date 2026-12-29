**Count the rows of `n` sacks that can be cut in at least two different ways**, modulo `1000000007`. Every such row counts once, no matter how many cuts it has.

- Every sack carries one small letter, so a row is a string of length `n`.
- There is a list of `m` different **bundles**. A bundle is a word.
- A row is **cut** into bundles when it is split into parts, from left to right, so that every sack is in one part and every part is a bundle of the list. A bundle may be used many times.
- Two cuts of the same row are different when their parts end at different places.

Write the function `twoWayRows(n, words)` (in Python and C: `two_way_rows`) that returns this number.
