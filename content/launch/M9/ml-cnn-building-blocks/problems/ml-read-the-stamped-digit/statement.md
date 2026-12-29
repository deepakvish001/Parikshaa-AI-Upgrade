Train a small network on scans of stamped digits and name the digit on new scans.

A scan is a grey $H \times W$ image, each pixel a whole number from 0 (white) to 9 (black). The stamp is 5 rows high and 3 columns wide, lies **anywhere** fully inside the image, and the scan is noisy. The digits are 0 to $K - 1$.

You get $n$ scans with digits and $m$ without.

**Write `read_stamps(photos, digits, unseen, classes)`.** `photos` is a float array $(n, H, W)$, `digits` integers of length $n$, `unseen` $(m, H, W)$, `classes` is $K$. Return $m$ whole numbers from 0 to $K - 1$. Do not change the inputs.

**The bar:** in every test, at least **80 percent** of your digits must agree with the judge's. A straight-line classifier on raw pixels stays below 40 percent with 4 or 5 digits.

Four functions are ready, on shapes $(N, C, H, W)$ and kernels $(O, C, k, k)$:

- `conv(x, w, b)` slides without padding, returns output and a note; `conv_back(g, w, note)` returns gradients for `w`, `b`, `x`;
- `pool(x, kh, kw)` keeps the largest of each block, returns output and a note; `pool_back(g, note)` returns the gradient for `x`.

A plan that works: conv, ReLU, pool, conv, ReLU, pool, dense. ReLU is $\max(0, z)$. Use a fixed seed for all random numbers. A test has 6 seconds on one thread; about 200 small steps are enough.
