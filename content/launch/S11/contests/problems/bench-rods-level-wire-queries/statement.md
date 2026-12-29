`n` rods stand in a row; rod `i` has height `h[i]`. For each of `q` questions, count the level wires possible among rods `l` to `r`, and add up their lengths.

- A level wire can join rods `i < j` if **every rod between them is strictly shorter than both** of them. Two neighbouring rods can always be joined.
- A question keeps only the rods `l` to `r`.
- The length of a wire is `j - i`.

**How many different wires are possible, and what is the sum of their lengths?**

The questions are hidden. Let `last` be the sum of lengths in the previous answer (`0` before the first question). A question gives `x` and `y`. Compute `l = (x + last) mod n + 1` and `r = (y + last) mod n + 1`. If `l > r`, swap them.

Write the function `wireQueries(h, asks)` (in Python and C: `wire_queries`) that returns both numbers for every question, in order.
