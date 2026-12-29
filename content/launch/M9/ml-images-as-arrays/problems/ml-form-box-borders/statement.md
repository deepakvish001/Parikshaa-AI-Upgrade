Find how strongly and in which direction the grey changes at every pixel.

`img` is a **`uint8`** array `(H, W)`, row 0 at the top. Two 3 × 3 tables are laid over each pixel's neighbourhood; matching numbers are multiplied and added, without turning the tables:

- `gx` (left to right) uses rows `-1 0 1`, `-2 0 2`, `-1 0 1`;
- `gy` (top to bottom) uses rows `-1 -2 -1`, `0 0 0`, `1 2 1`.

A pixel outside the image has the grey of the **nearest pixel** inside, so results are `(H, W)` too.

$$\text{strength} = \sqrt{g_x^2 + g_y^2}$$

The direction is the angle of the arrow $(g_x, g_y)$ in degrees, at least 0 and less than 360: brighter to the right is 0, **downwards** 90, left 180, upwards 270. Where strength is 0, direction is 0.

**Write `box_borders(img)`.** Return `(strength, direction)`, two float arrays of shape `(H, W)`. Do not change `img`.
