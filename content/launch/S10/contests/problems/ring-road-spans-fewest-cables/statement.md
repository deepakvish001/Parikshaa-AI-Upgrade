Find the fewest cables that give every span of a ring road exactly its number of cables.

- There are `n` villages on a ring. Span `i` joins village `i` to village `i + 1`, and span `n` joins village `n` back to village `1`.
- Span `i` must carry **exactly** `a[i]` cables.
- One cable covers an unbroken stretch of neighbouring spans, one layer on each. It may go past village `1`.
- A cable may also be a closed loop covering all `n` spans. Cable length does not matter.

**Find the smallest number of cables.**

Write the function `fewestCables(n, a)` (in Python and C: `fewest_cables`) that returns this number.
