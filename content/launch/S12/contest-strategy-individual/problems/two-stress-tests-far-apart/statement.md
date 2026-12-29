**Pick exactly two tests and find the largest number of entries you can break.**

- A test has `x` islands and `S − x` ferries, where `1 ≤ x ≤ S − 1`.
- Entry `i` **fails a test if `x > a[i]` and `S − x > b[i]`**.
- Your two tests have `x1` and `x2` islands, and must not be near copies: `|x1 − x2| ≥ G`.
- An entry is broken if it fails at least one of your tests.

Write the function `mostBroken(S, G, a, b)` (in Python and C: `most_broken`).
