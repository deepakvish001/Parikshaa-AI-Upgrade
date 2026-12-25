A night camera stands at the point `(0, 0)` of a reptile hall. It can be turned in any direction. It sees a wedge of a fixed width: everything whose direction from the camera lies between a start direction and that direction turned counterclockwise by the angle `θ`, **both edges included**. It sees to any distance.

The angle `θ` is given by a point `(c, d)` with `d > 0`: it is the angle from the positive x axis counterclockwise to the direction of `(c, d)`. So `0° < θ < 180°`.

`n` snakes sleep in the hall. Each snake is a straight segment from `(x1, y1)` to `(x2, y2)`. The line through a segment never passes through the camera. Snakes may cross or lie on each other, and they do not hide one another.

**Find the largest number of snakes that can be completely inside the view at the same time.**

Write the function `bestView(c, d, snakes)` (in Python and C: `best_view`) that returns this number.
