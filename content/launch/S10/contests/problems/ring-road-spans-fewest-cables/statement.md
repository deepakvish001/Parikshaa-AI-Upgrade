A telecom company has a ring road with `n` villages. Span `i` joins village `i` to village `i + 1`, and span `n` joins village `n` back to village `1`. The plan says that span `i` must carry **exactly** `a[i]` cables.

One cable covers an unbroken stretch of neighbouring spans, one layer on each of them. The stretch may go past village `1`. A cable may also be a closed loop that covers all `n` spans. The length of a cable does not matter.

**Find the smallest number of cables that gives every span exactly its number.**

Write the function `fewestCables(n, a)` (in Python and C: `fewest_cables`) that returns this number.
