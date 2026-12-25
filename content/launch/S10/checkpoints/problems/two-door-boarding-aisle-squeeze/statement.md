To save time, the gate boards an aircraft through **both doors**. The aisle is a line: the front door is at position `0`, row `r` is at position `r`, and the rear door is at position `N + 1`.

Each of the `m` passengers has a door `F` (front) or `B` (rear), an entry time `t` and a row `a`. They enter through their door at second `t` and walk towards their row at exactly one row per second, without stopping. The moment they reach row `a` they slip into the seat and leave the aisle. The aisle is wide enough for two people, so nobody is ever slowed down.

A front-door passenger and a rear-door passenger **squeeze past each other** if at some instant both are in the aisle at the same position. The instant need not be a whole second, and the first and last instant of each walk count too.

**Count the pairs that squeeze past each other.** No two passengers enter the same door at the same second.

Write the function `aislePairs(N, doors, times, rows)` (in Python and C: `aisle_pairs`).
