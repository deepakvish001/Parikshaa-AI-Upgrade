Blur a grey photo with a Gaussian and mix it with the sharp one.

`img` is a float array `(H, W)`. A neighbour `u` rows and `v` columns away gets weight $g_u \cdot g_v$, with `u`, `v` from `-r` to `r`:

$$r = ⌈3\sigma⌉, \quad g_k = \frac{e^{-k^2 / (2\sigma^2)}}{\sum_{j=-r}^{r} e^{-j^2 / (2\sigma^2)}}$$

($r$ is $3\sigma$ rounded up). The weights `g` add up to 1.

**Outside the photo**, mirror at the border pixel without repeating it: row `a b c` continues as `... c b | a b c | b a b c ...`. When `r` exceeds the photo the mirroring goes to and fro. An axis of one pixel repeats it.

With strength $s$ from 0 to 1:

$$\text{out} = (1 - s) \cdot \text{img} + s \cdot \text{blur}$$

**Write `soft_focus(img, sigma, s)`.** Return `(H, W)`. Do not round, and do not change `img`.
