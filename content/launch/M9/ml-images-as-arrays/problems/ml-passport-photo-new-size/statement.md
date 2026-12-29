Make a photo again at a new size, by nearest neighbour or bilinear blending.

`img` is a float array `(H, W, C)`. Pixel `i` covers `i` to `i + 1`, so its **centre is `i + 0.5`**. The new photo covers the same paper with `H2` rows and `W2` columns; new row `i`'s centre falls on the old photo at

$$p = \frac{(i + 0.5) \cdot H}{H_2}$$

and columns likewise with `W`, `W2`. Two ways:

- `"near"`: copy the old pixel covering the point, row $⌊p⌋$ (same for column). A point exactly between two pixels goes to the larger index.
- `"blend"`: $q = p - 0.5$, clamped to `0` … `H - 1`. With $a = ⌊q⌋$, $f = q - a$, row `a` gets weight $1 - f$ and row `a + 1` gets $f$; columns likewise. The new pixel is the sum of the four old pixels, each times its row and column weight.

**Write `new_size(img, H2, W2, way)`.** Return `(H2, W2, C)`. Do not round, do not smooth first when shrinking, and do not change `img`.
