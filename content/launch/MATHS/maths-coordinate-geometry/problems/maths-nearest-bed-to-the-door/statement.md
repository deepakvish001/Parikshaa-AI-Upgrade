The school hostel has a big dormitory, drawn on a map as a flat grid. The door is at point `(px, py)` and bed number `i` is at `(x_i, y_i)`. The warden wants to wake the bed nearest to the door first.

The distance here is the **straight line distance**: the length of a tight thread from one point to the other. By the Pythagoras rule it is `√(dx² + dy²)`, where `dx` and `dy` are the differences of the x and y values.

**Find the number of the nearest bed, and how many beds are at exactly that smallest distance.** If several are equally near, give the smallest bed number. Two beds may stand at the same point (a bunk bed).

Write the function `nearestBed(px, py, beds)` (in Python and C: `nearest_bed`).
