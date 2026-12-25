Harbans loads `n` spice sacks in a row on his wagon. Every sack carries one small letter, the letter of its spice, so a loaded wagon is a string of length `n`.

The market has a list of `m` different **bundles**. A bundle is a word, and it is sold as sacks that stand together in exactly this order. A row of sacks is **cut** into bundles when it is split into parts, from left to right, so that every sack is in one part and every part is a bundle of the list. A bundle may be used many times.

Two cuts of the same row are different when their parts end at different places. Harbans and his brother always cut the same row on their own, and they quarrel only when the row allows it.

**Count the rows of `n` sacks that can be cut in at least two different ways**, modulo `1000000007`. Every such row counts once, no matter how many cuts it has.

Write the function `twoWayRows(n, words)` (in Python and C: `two_way_rows`) that returns this number.
