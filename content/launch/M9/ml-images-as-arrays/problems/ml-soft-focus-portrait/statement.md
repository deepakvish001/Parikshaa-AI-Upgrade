A wedding photographer softens a portrait: blur a copy of the photo, then mix the copy with the sharp one.

`img` is a grey photo, a float array of shape `(H, W)`. The blur gives every pixel a weighted mean of the pixels around it. A neighbour `u` rows and `v` columns away gets the weight $g_u \cdot g_v$, where `u` and `v` run from `-r` to `r` and

$$r = ⌈3\sigma⌉, \quad g_k = \frac{e^{-k^2 / (2\sigma^2)}}{\sum_{j=-r}^{r} e^{-j^2 / (2\sigma^2)}}$$

The reach $r$ is $3\sigma$ rounded up to a whole number. So $\sigma$ (`sigma`) sets how wide the blur is, and the weights `g` add up to exactly 1.

**Outside the photo** the pixels are mirrored in the border pixel, and the border pixel itself is **not** repeated. The row `a b c` goes on as `... c b | a b c | b a b c ...`. When `r` is larger than the photo the mirror keeps going to and fro in this way. An axis with a single pixel repeats that pixel.

The softened photo mixes the two with a strength $s$ from 0 to 1:

$$\text{out} = (1 - s) \cdot \text{img} + s \cdot \text{blur}$$

**Write `soft_focus(img, sigma, s)`.** Return the array of shape `(H, W)`. Do not round, and do not change `img`.
