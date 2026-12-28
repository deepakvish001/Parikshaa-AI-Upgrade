A post office stamps one digit on every parcel slip and scans it. The clerk is in a hurry, so the stamp lands **anywhere** on the slip, and the scan is noisy.

A scan is a grey image of $H \times W$ pixels, indexed (row, column). Each pixel is a whole number from 0 (white) to 9 (black). The stamp is 5 rows high and 3 columns wide and always lies completely inside the image. The digits are 0 to $K - 1$.

You get $n$ scans with their digits and $m$ scans without. Name the digit of each of the $m$ scans.

**Write `read_stamps(photos, digits, unseen, classes)`.** `photos` is a float array of shape $(n, H, W)$, `digits` an integer array of length $n$, `unseen` a float array of shape $(m, H, W)$, and `classes` is $K$. Return $m$ whole numbers from 0 to $K - 1$. Do not change the inputs.

**The bar:** in every test, at least **80 percent** of your digits must agree with the judge's. A straight-line classifier on the raw pixels stays below 40 percent when there are 4 or 5 digits.

The starter holds four ready functions, so you can train a small network without deriving its gradients again. Images there have shape $(N, C, H, W)$ and kernels $(O, C, k, k)$:

- `conv(x, w, b)` slides without padding and returns the output and a note; `conv_back(g, w, note)` returns the gradients for `w`, `b` and `x`;
- `pool(x, kh, kw)` keeps the largest value of each block and returns the output and a note; `pool_back(g, note)` returns the gradient for `x`.

One plan that works: conv, ReLU, pool, conv, ReLU, pool, dense. ReLU is $\max(0, z)$. Use a fixed seed for all random numbers. A test has 6 seconds on one thread; about 200 small steps are enough.
