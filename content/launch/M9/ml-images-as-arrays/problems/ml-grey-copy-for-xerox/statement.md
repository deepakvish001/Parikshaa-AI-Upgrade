Turn a colour photo into a grey one with a weighted sum of its channels.

A colour photo is `(H, W, 3)`: red, green, blue from 0 to 255. A grey photo is `(H, W)`. With weights $w_r, w_g, w_b$, the grey value is

$$g = w_r \cdot R + w_g \cdot G + w_b \cdot B$$

**Write `grey_copy(photo, weights)`.** `photo` is a `uint8` array. `weights` is a float array in the order red, green, blue. Return a **float** array of shape `(H, W)`:

- if `photo` is `(H, W, 3)`, every pixel's grey value, not rounded;
- if `photo` is `(H, W)`, it is grey already: the same numbers as floats, weights unused.

Do not change `photo`.
