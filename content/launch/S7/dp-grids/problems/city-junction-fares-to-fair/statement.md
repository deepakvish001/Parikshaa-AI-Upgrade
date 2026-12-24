A town has junctions in `n` rows and `m` columns. Farida is at the top-left junction and the craft fair is at the bottom-right one. Shared autos go only **east** (to the next column) or **south** (to the next row), one road at a time, and **each road has its own fare**. `east[r][c]` is the fare from junction `(r, c)` to `(r, c+1)`, and `south[r][c]` is the fare from `(r, c)` to `(r+1, c)`.

**Find the smallest total fare to reach the fair.**

Write the function `cheapestTrip(east, south)` (in Python and C: `cheapest_trip`) that returns it.
