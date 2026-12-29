Count the ways to cover a wall of `n` metres, modulo `1000000007`.

- There are two pieces, as many as you like: a **flag** covers 1 metre, a **lamp string** covers exactly `L` metres.
- The whole wall must be covered, with no gap and no overlap.
- **Two lamp strings must never be next to each other.**
- Two ways are different if some metre is covered by another kind of piece, or by a lamp string starting at another place.

**Return the number of ways modulo `1000000007`.**

Write the function `countWalls(n, L)` (in Python and C: `count_walls`) that returns this count.
