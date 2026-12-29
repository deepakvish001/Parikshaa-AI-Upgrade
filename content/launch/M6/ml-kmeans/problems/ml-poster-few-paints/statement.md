Choose `k` paints that reproduce a photo with a small error. Every pixel is printed with the **nearest** paint.

A pixel is a point of three numbers from 0 to 255 (red, green, blue). The error of paints $p_1, \dots, p_k$ over $N$ pixels $x_1, \dots, x_N$ is

$$E = \frac{1}{N} \sum_{i=1}^{N} \min_{j} \|x_i - p_j\|^2$$

**Write `pick_paints(image, k)`.** `image` is a `uint8` array of shape `(h, w, 3)`. **Return a float array** of shape `(k, 3)`, values from 0 to 255: `k` paints with a **small error** $E$. They need not be colours of the image, may come in any order and may repeat.

The judge compares your error with the error $E^*$ of a careful solution. Every test image must satisfy

$$E \le 1.3 \cdot E^* + 0.01$$

Paints chosen without looking at the image do not come near this bar, and one quick attempt that starts badly often misses it too.
