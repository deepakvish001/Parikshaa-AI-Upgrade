Mark ink pixels by comparing each pixel with the mean of its surroundings.

`img` is a `uint8` array `(H, W)`. The window of a pixel holds all pixels at most `r` rows **and** `r` columns away; at the border it is **cut off** (only existing pixels count).

$$\text{mean}_{i,j} = \frac{1}{|N_{i,j}|} \sum_{(a,b) \in N_{i,j}} \text{img}_{a,b}$$

$N_{i,j}$ is the window of pixel $(i, j)$, $|N_{i,j}|$ its size. A pixel is **ink** when it is **strictly less** than the mean minus `c`:

$$\text{ink}_{i,j} ⇔ \text{img}_{i,j} < \text{mean}_{i,j} - c$$

**Write `ledger_ink(img, r, c)`.** Return `(mean, ink)`: a float and a boolean array, both `(H, W)`. `r` can be 0 and can be larger than the photo; on large photos it can be in the hundreds. Do not change `img`.
