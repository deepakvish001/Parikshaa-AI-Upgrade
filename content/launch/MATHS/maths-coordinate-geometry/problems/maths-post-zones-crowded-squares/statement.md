A post office draws `n` delivery zones on a map. Each zone is a rectangle with sides along the map lines. It goes from corner `(x1, y1)` to corner `(x2, y2)`. The map is made of unit squares, and a zone covers every unit square inside it. The **depth** of a unit square is the number of zones that cover it. Zones that only touch along a side share no square.

The postmaster calls a unit square **crowded** if its depth is at least `k`. **Find the total area of the crowded squares, and the largest depth anywhere on the map.**

Write the function `crowdedArea(n, k, zones)` (in Python and C: `crowded_area`) that returns the area and the largest depth.
