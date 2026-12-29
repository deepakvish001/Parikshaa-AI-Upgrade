From die counts, return each face's surprise in bits and the average surprise (entropy).

A face with count $c_i$ of $N$ throws has share $p_i = c_i / N$. Its surprise in bits is

$$s_i = \log_2 \frac{1}{p_i}$$

(share $1/2$ gives 1 bit, $1/4$ gives 2, a certain face 0). The average surprise per throw is

$$H = \sum_{i:\ p_i > 0} p_i \cdot s_i$$

**Write `face_surprise(counts)`.** `counts` is a 1-D array of whole numbers.

**Return two things:** a float array of each face's surprise, and $H$. A face that never came gets `-1.0` and is left out of $H$. Do not change the input.

The surrounding program reads the cases and prints the results.
