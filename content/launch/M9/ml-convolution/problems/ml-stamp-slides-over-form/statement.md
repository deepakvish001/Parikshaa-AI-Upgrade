Slide a kernel over an image, and measure how different the result is when the kernel is rotated by 180 degrees.

The kernel never hangs over the border. With image $X$ $(H \times W)$ and kernel $K$ $(k_h \times k_w)$, from 0:

$$Y[r, c] = \sum_{i=0}^{k_h - 1} \sum_{j=0}^{k_w - 1} K[i, j] \cdot X[r + i, c + j]$$

$Y$ has $H - k_h + 1$ rows and $W - k_w + 1$ columns. For example, the row `2 -1` on the image row `5 3` gives $2 \cdot 5 + (-1) \cdot 3 = 7$. Machine learning calls this "convolution"; mathematics first turns the kernel by 180 degrees.

**Write `slide_and_turn(image, kernel)`.** Both are 2-D integer arrays, rows first. Return two arrays of the same shape:

- `out`: the table $Y$ with the kernel as it is;
- `gap`: `out` minus the table made with the kernel turned by 180 degrees.

Do not change the inputs.
