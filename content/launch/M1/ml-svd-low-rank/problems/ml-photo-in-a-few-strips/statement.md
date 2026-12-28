A photo studio sends grey photos over a slow line. A photo is a table of `m` rows and `n` columns of pixels, each from 0 to 255. There are two ways to send it.

- **Plain:** every pixel is sent, `pix` bytes each. The photo arrives exactly.
- **Strips:** a strip is one strength, a list of `m` numbers for the rows and a list of `n` numbers for the columns. Alone it makes the picture $\text{strength} \cdot row_i \cdot col_j$; several strips are added up. Every one of the $1 + m + n$ numbers of a strip is sent, `num` bytes each.

With $k$ strips the studio always picks the $k$ strips whose sum $P$ is as close to the photo $A$ as possible. What is left is the **error per pixel**

$$E = \sqrt{\frac{1}{m \, n} \sum_{i, j} (A_{ij} - P_{ij})^2}$$

$P$ is not rounded. With $k = 0$ it is all zeros.

For each customer with a limit of `B` bytes the studio does this. If the plain photo fits into `B` bytes, it is sent plain. If not, it sends as many strips as fit, but never more than $\min(m, n)$, because then the picture is already exact.

**Write `strip_report(photo, pix, num, budgets)`.** `photo` is an `(m, n)` float array and `budgets` a 1-D integer array of `q` limits. Return three arrays of length `q`: the number of strips, or `-1` for a plain photo; the bytes sent; and the error per pixel, 0 for a plain photo.
