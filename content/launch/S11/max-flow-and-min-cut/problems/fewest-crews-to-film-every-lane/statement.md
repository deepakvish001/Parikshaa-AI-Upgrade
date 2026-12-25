A film set has `n` spots and `m` one-way lanes. Lane `i` goes from spot `u` to spot `v`, and always `u < v`. Every camera crew starts at spot `1`, walks along lanes, and ends at spot `n`. A crew films every lane it walks.

The director wants lane `i` to be filmed by **at least** `lo` crews. The lane is narrow, so **at most** `hi` crews may walk it in the whole day. Crews may share a route or take different ones.

**Find the smallest number of crews that satisfies every lane, or `-1` if no number of crews can.**

Write the function `fewestCrews(n, lanes)` (in Python and C: `fewest_crews`).
