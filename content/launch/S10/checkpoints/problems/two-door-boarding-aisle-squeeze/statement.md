Count the pairs of passengers from opposite doors who pass each other in the aisle.

- The front door is at position `0`, row `r` at position `r`, the rear door at `N + 1`.
- Each of the `m` passengers has a door `F` or `B`, an entry time `t` and a row `a`. They enter at second `t` and walk one row per second towards row `a`, without stopping. On reaching it they leave the aisle.
- The aisle fits two, so nobody is slowed.
- A front and a rear passenger **squeeze past** if at some instant both are in the aisle at the same position. The instant need not be a whole second; the first and last instant of a walk count.
- No two enter the same door at the same second.

**Count such pairs.**

Write the function `aislePairs(N, doors, times, rows)` (in Python and C: `aisle_pairs`).
