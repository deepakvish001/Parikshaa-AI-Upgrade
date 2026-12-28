A studio takes one passport photo, but every office form wants its own number of rows and columns. The photo must be made again at the new size.

`img` is a float array of shape `(H, W, C)`: rows, columns, colours. Pixel `i` along an axis covers the space from `i` to `i + 1`, so its **centre is at `i + 0.5`**. The new photo covers the same paper with `H2` rows and `W2` columns. The centre of new row `i` therefore falls on the old photo at

$$p = \frac{(i + 0.5) \cdot H}{H_2}$$

and in the same way for columns, with `W` and `W2`. There are two ways to fill a new pixel:

- `"near"`: copy the old pixel that covers the point: row $⌊p⌋$ ($p$ rounded down to a whole number), and the same for the column. A point exactly between two pixels belongs to the one with the larger index.
- `"blend"`: measure from the centres, $q = p - 0.5$, and move `q` into the range from `0` to `H - 1` if it is outside. With $a = ⌊q⌋$ and $f = q - a$, row `a` gets the weight $1 - f$ and row `a + 1` gets $f$. Columns get weights in the same way. The new pixel is the sum of the four old pixels, each times its row weight and its column weight.

**Write `new_size(img, H2, W2, way)`.** Return an array of shape `(H2, W2, C)`. Do not round the values, do not smooth the photo first when it shrinks, and do not change `img`.
