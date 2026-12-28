A bank reads its account opening forms by machine. To find the printed boxes it looks for places where the grey changes quickly.

`img` is a **`uint8`** array of shape `(H, W)`; row 0 is at the top. Two small tables are laid over the 3 by 3 pixels around every pixel, and the numbers that meet are multiplied and added, without turning the tables:

- `gx`, the change from left to right, uses the rows `-1 0 1`, `-2 0 2`, `-1 0 1`;
- `gy`, the change from top to bottom, uses the rows `-1 -2 -1`, `0 0 0`, `1 2 1`.

A pixel outside the form has the grey of the **nearest pixel** of the form. So the results have the shape `(H, W)` too.

For every pixel we want the strength and the direction in which the form gets brighter:

$$\text{strength} = \sqrt{g_x^2 + g_y^2}$$

The direction is the angle of the arrow $(g_x, g_y)$ in degrees, at least 0 and less than 360. Brighter to the right is 0, brighter **downwards** is 90, brighter to the left is 180, brighter upwards is 270. Where the strength is 0, the direction is 0.

**Write `box_borders(img)`.** Return `(strength, direction)`, two float arrays of shape `(H, W)`. Do not change `img`.
