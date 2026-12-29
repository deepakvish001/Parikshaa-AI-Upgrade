**Find the smallest total length a van can drive if it must go along every lane at least once.**

- A town has `n` crossings and `m` two-way lanes. Every crossing can be reached from every other.
- No two lanes join the same pair of crossings, and no lane joins a crossing to itself.
- The lanes may form loops, but **no lane belongs to two different loops**.
- The van may start at any crossing and stop at any crossing (the same one or a different one).
- It may drive a lane again, and pays its length every time.

Write the function `shortestRound(n, lanes)` (in Python and C: `shortest_round`), where each lane is `u, v, w`, that returns this length.
