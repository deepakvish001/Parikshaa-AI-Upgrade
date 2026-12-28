A city map is held on a wall by one pin. Its places are points (x, y). The map is first **stretched** and then **turned**, and the pin holds its own spot during both:

- the stretch makes every distance from the pin `sx` times as long along x and `sy` times as long along y
- the turn then moves the stretched map by `degrees`, anticlockwise (clockwise when it is negative), around the pin

$$R = \begin{bmatrix} \cos a & -\sin a \\ \sin a & \cos a \end{bmatrix}$$

Here $a$ is the angle in radians and $R$ is the table that turns a point about (0, 0).

A program for this is ready, but the office sends it back with a note:

- "With the pin at (0, 0) and both stretches 1, all is well."
- "Any other pin: the place under the pin itself moves."
- "With `sx` and `sy` not equal: two streets, one along x and one along y, no longer meet at a right angle after a turn of 30 degrees. On the real map they do."

**Repair `turn_about_pin(points, pin, stretch, degrees)`.** `points` is an `(n, 2)` float array, `pin` holds the two numbers of the pin, `stretch` holds `sx` and `sy`. Return the new points as an `(n, 2)` array, in the same order. Do not change the inputs.
