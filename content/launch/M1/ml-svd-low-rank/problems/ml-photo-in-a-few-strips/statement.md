For each byte limit, decide whether to send a photo plain or as low-rank strips, and report bytes and error.

A photo has `m` rows and `n` columns of pixels, each from 0 to 255.

- **Plain:** every pixel is sent, `pix` bytes each. It arrives exactly.
- **Strips:** a strip is one strength, `m` row numbers and `n` column numbers. It makes the picture $\text{strength} \cdot row_i \cdot col_j$, and strips are added. All $1 + m + n$ numbers of a strip are sent, `num` bytes each.

With $k$ strips you always pick those whose sum $P$ is as close to the photo $A$ as possible. The **error per pixel** is

$$E = \sqrt{\frac{1}{m \, n} \sum_{i, j} (A_{ij} - P_{ij})^2}$$

$P$ is not rounded. With $k = 0$ it is all zeros.

For a limit of `B` bytes: if the plain photo fits, send it plain. If not, send as many strips as fit, but never more than $\min(m, n)$, since the picture is then exact.

**Write `strip_report(photo, pix, num, budgets)`.** `photo` is an `(m, n)` float array and `budgets` a 1-D integer array of `q` limits.

**Return three arrays of length `q`:** the number of strips (`-1` for plain), the bytes sent, and the error per pixel (0 for plain).
