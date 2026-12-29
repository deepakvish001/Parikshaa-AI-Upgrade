Find the smallest total fare from the top-left junction of a grid to the bottom-right one.

The junctions are in `n` rows and `m` columns. You go only **east** (to the next column) or **south** (to the next row), one road at a time, and **each road has its own fare**:

- `east[r][c]` is the fare from junction `(r, c)` to `(r, c+1)`.
- `south[r][c]` is the fare from `(r, c)` to `(r+1, c)`.

**Return the smallest total fare.**

Write the function `cheapestTrip(east, south)` (in Python and C: `cheapest_trip`) that returns it.
