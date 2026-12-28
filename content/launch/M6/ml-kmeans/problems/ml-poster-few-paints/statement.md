A tea stall wants its photo printed as a poster, but the printer can mix only `k` paints. Every pixel is printed with the paint **nearest** to its colour. A pixel is a point with three numbers from 0 to 255 (red, green, blue), and the error of a set of paints $p_1, \dots, p_k$ over the $N$ pixels $x_1, \dots, x_N$ is

$$E = \frac{1}{N} \sum_{i=1}^{N} \min_{j} \|x_i - p_j\|^2$$

**Write `pick_paints(image, k)`.** `image` is a `uint8` array of shape `(h, w, 3)`. Return a float array of shape `(k, 3)` with values from 0 to 255: `k` paints with a **small error** $E$. The paints need not be colours of the image, may come in any order, and may repeat.

There is no single right answer. The judge works out the error of your paints from the image itself and compares it with the error $E^*$ of a careful solution. You pass when

$$E \le 1.3 \cdot E^* + 0.01$$

Every test image has to pass. Paints chosen without looking at the image do not come near this bar, and one quick attempt that starts badly often misses it too.
