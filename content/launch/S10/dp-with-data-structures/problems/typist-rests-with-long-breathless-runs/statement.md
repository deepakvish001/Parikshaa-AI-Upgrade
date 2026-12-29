Choose breaks between typing lines at the smallest total cost.

- There are `n` lines in order. Line `i` has `len[i]` characters.
- A break may be taken after any line except the last. A break after line `i` costs `cost[i]` minutes.
- The lines between two breaks (or from the start, or to the end) form a **run**. A run may have at most `K` characters in total.

**Find the smallest total cost of the breaks.** A line cannot be split. If some line cannot fit in any run, the answer is `-1`.

Write the function `minTiredness(n, K, len, cost)` (in Python and C: `min_tiredness`) that returns this number.
