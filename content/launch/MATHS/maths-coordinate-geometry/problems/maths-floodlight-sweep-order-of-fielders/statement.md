On a cricket ground a lamp at `(ox, oy)` throws a thin beam. At first the beam points in the direction `(sx, sy)`. Then it turns **clockwise** (the way clock hands move, with `x` to the right and `y` up) for one full round.

Fielder `i` stands at `(x_i, y_i)`. The beam finds him when it points at him. Fielders found at the same moment are listed **nearer to the lamp first**, and at the same distance, the smaller number first.

**Print the numbers of the fielders in the order the beam finds them.** A fielder in the starting direction is found first, at the start.

Write the function `sweepOrder(ox, oy, sx, sy, x, y)` (in Python and C: `sweep_order`).
