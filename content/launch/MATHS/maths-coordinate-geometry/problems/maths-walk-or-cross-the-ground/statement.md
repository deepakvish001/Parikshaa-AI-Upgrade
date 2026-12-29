You start at `(0, 0)` and can walk at most `d` steps. **Count the places `(x, y)` in three groups: reachable even on the paths; reachable only by crossing the ground; not reachable at all.**

- **On the paths** (only east-west and north-south) the walk is `|x| + |y|` steps: the **Manhattan distance**. (`|v|` means `v` without its minus sign.)
- **Across the ground** it is a straight line of `√(x² + y²)` steps: the **straight line distance**.
- A walk of exactly `d` steps is allowed.

Write the function `sortPlaces(d, places)` (in Python and C: `sort_places`) that returns the three counts.
