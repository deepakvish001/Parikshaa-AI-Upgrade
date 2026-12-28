An office scans its forms as grey images and looks for a small mark on them. It keeps a small table of numbers, the **kernel**, and slides it over the image like a stamp.

Here is one step. Lay the kernel on the image so that every kernel number covers one image number. Multiply each covered pair and add all the products. That one sum is one output number. For example, the kernel row `2 -1` laid on the image row `5 3` gives $2 \cdot 5 + (-1) \cdot 3 = 7$.

Then move the kernel one place to the right and do it again. At the end of a row, go back to the left and one row down. The kernel never hangs over the border of the image. The output keeps the same layout: a place further right gives a number further right.

With an image $X$ of size $H \times W$ and a kernel $K$ of size $k_h \times k_w$, counting from 0:

$$Y[r, c] = \sum_{i=0}^{k_h - 1} \sum_{j=0}^{k_w - 1} K[i, j] \cdot X[r + i, c + j]$$

$Y$ has $H - k_h + 1$ rows and $W - k_w + 1$ columns. Machine learning calls this step "convolution". Mathematics books first turn the kernel by 180 degrees, so that its last number becomes its first. The office wants to know how much that changes.

**Write `slide_and_turn(image, kernel)`.** Both are 2-D integer arrays, rows first. Return two arrays of the same shape:

- `out`: the table $Y$ made with the kernel as it is;
- `gap`: `out` minus the table made with the kernel turned by 180 degrees.

Do not change the inputs. The program around your function reads the cases and prints the results.
