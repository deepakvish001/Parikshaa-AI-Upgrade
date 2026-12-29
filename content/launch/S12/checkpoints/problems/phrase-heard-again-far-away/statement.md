**For each of `q` questions `i`, `d` on a string `s`, find the largest length that is repeated far away.**

- `s` is a line of lowercase letters. Positions are numbered from 1.
- A length `L` is **repeated far away** if there is a position `j` with `|i - j| ≥ d` such that the `L` letters starting at `i` are the same as the `L` letters starting at `j`.
- Both pieces must lie fully inside `s`. The two pieces may overlap.

Write the function `farEchoes(s, queries)` (in Python and C: `far_echoes`) that returns one length for every question, in order.
