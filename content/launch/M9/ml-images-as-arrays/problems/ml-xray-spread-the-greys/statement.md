Spread out the greys of a flat image with histogram equalisation.

`photo` is a `uint8` array `(H, W)`, $N = H \cdot W$.

- `hist` has 256 entries: $\text{hist}_v$ is the number of pixels with grey exactly $v$.
- $F(v)$ is the number of pixels with grey **at most** $v$.
- $m$ is $F$ of the smallest grey in the photo.

Each pixel with grey $v$ becomes

$$\text{new}(v) = \text{round}\left(255 \cdot \frac{F(v) - m}{N - m}\right)$$

`round` goes to the nearest whole number, and **a half always goes up** (42.5 becomes 43 and 76.5 becomes 77). So the smallest grey becomes 0 and the largest 255.

If all pixels have the same grey ($N = m$), the photo stays as it is.

**Write `spread_greys(photo)`.** Return `hist`, an integer array of length 256 for the **old** photo, and the new photo, an integer array `(H, W)`. Do not change `photo`.
