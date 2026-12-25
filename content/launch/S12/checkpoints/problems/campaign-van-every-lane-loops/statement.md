A town has `n` crossings and `m` two-way lanes, and every crossing can be reached from every other. No two lanes join the same pair of crossings, and no lane joins a crossing to itself. The lanes may form loops, but **no lane belongs to two different loops**.

An election van must drive along **every lane at least once**. It may start at any crossing and stop at any crossing (the same one or a different one). It may drive a lane again, and pays its length every time.

**Find the smallest total length the van can drive.**

Write the function `shortestRound(n, lanes)` (in Python and C: `shortest_round`), where each lane is `u, v, w`, that returns this length.
