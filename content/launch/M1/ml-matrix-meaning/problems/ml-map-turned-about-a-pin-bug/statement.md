Repair `turn_about_pin(points, pin, stretch, degrees)` so that points are stretched and then turned around the pin, which stays put.

First the stretch makes every distance from the pin `sx` times as long along x and `sy` times along y. Then the result is turned by `degrees` around the pin, anticlockwise (clockwise when negative). With angle $a$ in radians, this table turns a point about (0, 0):

$$R = \begin{bmatrix} \cos a & -\sin a \\ \sin a & \cos a \end{bmatrix}$$

The ready program has problems:

- With the pin at (0, 0) and both stretches 1, all is well.
- With any other pin, the place under the pin itself moves.
- With `sx` and `sy` unequal, two streets along x and along y no longer meet at a right angle after a turn of 30 degrees. They should.

**Repair `turn_about_pin(points, pin, stretch, degrees)`.** `points` is an `(n, 2)` float array, `pin` holds the pin's two numbers, `stretch` holds `sx` and `sy`.

**Return the new points as an `(n, 2)` array, in the same order.** Do not change the inputs.
