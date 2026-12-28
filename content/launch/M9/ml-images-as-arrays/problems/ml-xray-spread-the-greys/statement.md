In a small hospital the X-ray pictures look flat: nearly all their greys lie close together, so a thin crack is hard to see. The doctor wants the greys spread out. A grey that many pixels share should get more room.

An X-ray is a grey photo, an array of shape `(H, W)`: `H` rows, `W` columns, and one whole number from 0 (black) to 255 (white) for each pixel. Let $N = H \cdot W$ be the number of pixels.

- The **histogram** `hist` has 256 entries. $\text{hist}_v$ is the number of pixels whose grey is exactly $v$. Greys that never occur have 0.
- $F(v)$ is the number of pixels whose grey is **at most** $v$.
- $m$ is $F$ of the smallest grey in the photo: how many pixels have that smallest grey.

Every pixel with grey $v$ gets the new grey

$$\text{new}(v) = \text{round}\left(255 \cdot \frac{F(v) - m}{N - m}\right)$$

Here `round` goes to the nearest whole number, and **a half always goes up**: 42.5 becomes 43 and 76.5 becomes 77. So the smallest grey becomes 0 and the largest becomes 255.

If all pixels have the same grey, then $N = m$ and the formula cannot work. In that case the photo stays as it is.

**Write `spread_greys(photo)`.** `photo` is a `uint8` array of shape `(H, W)`. Return `hist`, an integer array of length 256 for the **old** photo, and the new photo, an integer array of shape `(H, W)`. Do not change `photo`.

The program around your function reads the cases and prints the results.
