Find the largest number of snakes that can be completely inside a camera's view at the same time.

- The camera stands at `(0, 0)` and can be turned in any direction. It sees to any distance.
- The view is all directions from a start direction to that direction turned counterclockwise by the angle `θ`, **both edges included**.
- `θ` is given by a point `(c, d)` with `d > 0`: the angle from the positive x axis counterclockwise to the direction of `(c, d)`. So `0° < θ < 180°`.
- `n` snakes are straight segments from `(x1, y1)` to `(x2, y2)`. The line through a segment never passes through the camera.
- Snakes may cross or lie on each other, and do not hide one another.

Write the function `bestView(c, d, snakes)` (in Python and C: `best_view`). **Return that number.**
