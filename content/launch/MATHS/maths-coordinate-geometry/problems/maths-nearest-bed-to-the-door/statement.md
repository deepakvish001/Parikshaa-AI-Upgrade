The door is at point `(px, py)` and bed number `i` is at `(x_i, y_i)`. **Find the number of the nearest bed, and how many beds are at exactly that smallest distance.**

- Distance is the **straight line distance**: `√(dx² + dy²)` (Pythagoras rule), where `dx` and `dy` are the differences of the x and y values.
- If several beds are equally near, give the smallest bed number.
- Two beds may be at the same point (a bunk bed).

Write the function `nearestBed(px, py, beds)` (in Python and C: `nearest_bed`).
