Add one cable so that as many village pairs as possible stay connected after any single cut.

- `n` villages are joined by `m` two-way cables, and every village can reach every other. Two villages may have more than one cable.
- A pair of different villages is **safe** if they can still reach each other after any one cable is cut, whichever it is.
- Exactly **one new cable** is laid, between any two different villages, even two that already share a cable.

**Find the largest possible number of safe pairs after the new cable.** Count all safe pairs, also those safe before. With one village there is no cable to lay, and the answer is 0.

Write the function `safestPairs(n, cables)` (in Python and C: `safest_pairs`) that returns this number.
