`n` rectangular zones are drawn on a map made of unit squares. **Find the total area of the crowded squares, and the largest depth anywhere on the map.**

- A zone has sides along the map lines and goes from corner `(x1, y1)` to corner `(x2, y2)`. It covers every unit square inside it.
- The **depth** of a unit square is the number of zones that cover it.
- Zones that only touch along a side share no square.
- A square is **crowded** if its depth is at least `k`.

Write the function `crowdedArea(n, k, zones)` (in Python and C: `crowded_area`) that returns the area and the largest depth.
