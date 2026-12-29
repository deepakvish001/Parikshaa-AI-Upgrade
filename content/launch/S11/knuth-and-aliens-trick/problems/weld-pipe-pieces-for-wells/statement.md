`n` pipe pieces lie in a row, and piece `i` has length `len[i]`. You need **exactly `m` pipe strings**. A string must be made of **neighbouring** pieces of the row, in their order, and every piece is used.

One weld joins two neighbouring parts into one. Its cost is the **total length** of the new part. A string of a single piece needs no weld.

You choose which pieces form each string and the order of the welds. **Find the smallest total welding cost.**

Write the function `leastWelding(n, m, len)` (in Python and C: `least_welding`) that returns it.
