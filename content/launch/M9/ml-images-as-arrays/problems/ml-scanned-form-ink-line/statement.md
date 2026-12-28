A school scans its admission forms. Ink is dark and paper is bright, but every pen and every paper has its own grey, so the dividing line must come from the scan itself.

`img` is a `uint8` array of shape `(H, W)`. A line `T` from 0 to 254 puts every pixel with grey **at most `T`** into the ink group and all others into the paper group. Let $w_0$ and $w_1$ be the shares of all pixels in the two groups, and $m_0$ and $m_1$ the mean greys of the groups. How well `T` parts them is

$$B(T) = w_0 \cdot w_1 \cdot (m_0 - m_1)^2$$

Only a line with **both groups non-empty** counts. The best line has the largest $B$. A line whose $B$ is less than $10^{-9}$ below the largest counts as equally good, and among equally good lines the **smallest `T`** is taken.

The clearness of the split compares $B$ with the variance $V$ of all pixels (the squared distances of all pixels from their common mean, added up and divided by the number of pixels):

$$\text{clear} = \frac{B(T)}{V}$$

**Write `ink_line(img)`.** Return `(T, B, clear)`: the best line, the largest $B$ and the clearness. A scan in which all pixels have the same grey cannot be split: return `(-1, 0.0, 0.0)`. Do not change `img`.
