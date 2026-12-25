A goldsmith has `n` rods standing in a row on his bench. Rod `i` has height `h[i]`.

He can stretch a level wire between rods `i < j` if **every rod between them is strictly shorter than both** of them. Two neighbouring rods can always be joined.

He asks `q` questions. In each one he keeps only the rods `l` to `r` on the bench. **How many different wires are possible among them, and what is the sum of their lengths?** The length of a wire is `j - i`.

The questions are hidden. Let `last` be the sum of lengths in the previous answer (`0` before the first question). A question gives `x` and `y`. Compute `l = (x + last) mod n + 1` and `r = (y + last) mod n + 1`. If `l > r`, swap them.

Write the function `wireQueries(h, asks)` (in Python and C: `wire_queries`) that returns both numbers for every question, in order.
