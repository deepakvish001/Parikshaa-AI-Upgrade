Meera stands at the hostel gate `(0, 0)` of her school. The recess is short: she can walk at most `d` steps. There are two ways to reach a place at `(x, y)`.

- **On the paths:** the paths run only east-west and north-south, so the walk is `|x| + |y|` steps. This is the **Manhattan distance**. (`|v|` means `v` without its minus sign.)
- **Across the ground:** she walks in a straight line of `√(x² + y²)` steps. This is the **straight line distance**.

A walk of exactly `d` steps is allowed.

**Count the places in three groups:** reachable even on the paths; reachable only by crossing the ground; not reachable at all.

Write the function `sortPlaces(d, places)` (in Python and C: `sort_places`) that returns the three counts.
