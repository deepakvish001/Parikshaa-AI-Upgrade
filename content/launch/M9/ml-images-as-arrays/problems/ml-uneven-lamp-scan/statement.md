An old shop ledger is photographed under one table lamp. Near the lamp even the ink is bright, and far from it even the paper is dark, so no single grey parts the two. Each pixel must be compared with **its own surroundings**.

`img` is a `uint8` array of shape `(H, W)`. The window of a pixel holds all pixels at most `r` rows **and** at most `r` columns away from it. At the border the window is **cut off**: only pixels that exist belong to it, and the mean is taken over those only.

$$\text{mean}_{i,j} = \frac{1}{|N_{i,j}|} \sum_{(a,b) \in N_{i,j}} \text{img}_{a,b}$$

Here $N_{i,j}$ is the window of pixel $(i, j)$ and $|N_{i,j}|$ is its number of pixels. The pixel is **ink** when its grey is **strictly less** than the mean minus `c`:

$$\text{ink}_{i,j} \iff \text{img}_{i,j} < \text{mean}_{i,j} - c$$

**Write `ledger_ink(img, r, c)`.** Return `(mean, ink)`: a float array and a boolean array, both of shape `(H, W)`. `r` can be 0 and can be larger than the whole photo. Do not change `img`.

The photos are large and `r` can be in the hundreds. The program around your function prints a summary of each row.
