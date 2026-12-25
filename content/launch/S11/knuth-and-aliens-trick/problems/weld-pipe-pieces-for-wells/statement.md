A workshop has `n` pipe pieces lying in a row. Piece `i` has length `len[i]`. The village needs **exactly `m` pipe strings**, one for each new borewell. The pipes have numbered threads, so a string must be made of **neighbouring** pieces of the row, in their order. Every piece is used.

One weld joins two neighbouring parts into one. Its cost is the **total length** of the new part. A string made of a single piece needs no weld.

You choose which pieces form each string and in which order the welds are done. **Find the smallest total welding cost.**

Write the function `leastWelding(n, m, len)` (in Python and C: `least_welding`) that returns it.
