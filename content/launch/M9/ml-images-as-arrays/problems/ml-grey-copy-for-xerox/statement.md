A xerox shop prints only in black and grey, but people bring colour photos too.

A **colour photo** is an array of shape `(H, W, 3)`: `H` rows, `W` columns, and three numbers from 0 to 255 for each pixel, in the order red, green, blue. A **grey photo** is an array of shape `(H, W)`: just one number for each pixel, 0 for black and 255 for white.

To the eye, green light looks much brighter than the same amount of blue light. So the shop gives each colour a **weight**. The grey value of a pixel is

$$g = w_r \cdot R + w_g \cdot G + w_b \cdot B$$

where $R, G, B$ are the red, green and blue numbers of the pixel and $w_r, w_g, w_b$ are the three weights.

**Write `grey_copy(photo, weights)`.** `photo` is a `uint8` array (whole numbers from 0 to 255). `weights` is a float array with the three weights in the order red, green, blue. Return a **float** array of shape `(H, W)`:

- if `photo` has shape `(H, W, 3)`, the grey value of every pixel, not rounded;
- if `photo` has shape `(H, W)`, it is grey already: the same numbers, as floats. The weights are not used.

Do not change `photo`.

The program around your function reads the cases and prints the results.
