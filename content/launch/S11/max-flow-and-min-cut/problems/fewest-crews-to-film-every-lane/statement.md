A set has `n` spots and `m` one-way lanes; lane `i` goes from spot `u` to spot `v`, and always `u < v`. **Find the smallest number of crews that satisfies every lane, or `-1` if no number of crews can.**

- Every camera crew starts at spot `1`, walks along lanes, and ends at spot `n`. A crew films every lane it walks.
- Lane `i` must be filmed by **at least** `lo` crews.
- **At most** `hi` crews may walk it in the whole day.
- Crews may share a route or take different ones.

Write the function `fewestCrews(n, lanes)` (in Python and C: `fewest_crews`).
