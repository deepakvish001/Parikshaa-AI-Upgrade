A telecom company has joined `n` villages with `m` fibre cables. A cable works in both directions, and every village can reach every other village. Two villages may be joined by more than one cable.

A pair of different villages is **safe** if they can still reach each other after any one cable is cut, whichever cable it is.

The company will lay **exactly one new cable**, between any two different villages, even two that already share a cable.

**Find the largest possible number of safe pairs after the new cable is laid.** Count all safe pairs, also those that were safe before. With one village there is no cable to lay, and the answer is 0.

Write the function `safestPairs(n, cables)` (in Python and C: `safest_pairs`) that returns this number.
