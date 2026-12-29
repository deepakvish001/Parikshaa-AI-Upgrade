Find the grey threshold that best separates ink from paper (Otsu's method).

`img` is a `uint8` array `(H, W)`. A line `T` from 0 to 254 puts pixels with grey **at most `T`** into the ink group, others into paper. With $w_0$, $w_1$ the shares of pixels in the groups and $m_0$, $m_1$ their mean greys,

$$B(T) = w_0 \cdot w_1 \cdot (m_0 - m_1)^2$$

Only lines with **both groups non-empty** count. The best has the largest $B$. A $B$ less than $10^{-9}$ below the largest is equally good, and among equals the **smallest `T`** wins.

With $V$ the variance of all pixels (mean squared distance from their mean):

$$\text{clear} = \frac{B(T)}{V}$$

**Write `ink_line(img)`.** Return `(T, B, clear)`. If all pixels have the same grey, return `(-1, 0.0, 0.0)`. Do not change `img`.
