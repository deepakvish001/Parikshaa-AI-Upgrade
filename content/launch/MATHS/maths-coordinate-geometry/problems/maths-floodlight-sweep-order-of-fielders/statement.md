A beam from a lamp at `(ox, oy)` first points in the direction `(sx, sy)`, then turns **clockwise** for one full round. **Print the numbers of the fielders in the order the beam finds them.**

- Fielder `i` stands at `(x_i, y_i)`. The beam finds a fielder when it points at them.
- Clockwise means the way clock hands move, with `x` to the right and `y` up.
- Fielders found at the same moment are listed **nearer to the lamp first**; at the same distance, the smaller number first.
- A fielder in the starting direction is found first, at the start.

Write the function `sweepOrder(ox, oy, sx, sy, x, y)` (in Python and C: `sweep_order`).
