A car detector does not draw boxes from nothing. It starts from **anchors**: ready-made boxes laid over the photo in a regular pattern, which it later moves and stretches.

The network turns the photo into a grid of `rows` by `cols` cells. Each cell covers a square of `stride` by `stride` pixels, so the photo is `cols * stride` wide and `rows * stride` high. The middle of the cell in row $r$ and column $c$, both counted from 0, is

$$c_x = (c + 0.5) \cdot \text{stride}, \quad c_y = (r + 0.5) \cdot \text{stride}$$

Every cell gets one anchor for each pair of a **scale** $s$ and a **ratio** $q$, all with the same middle. The ratio is the height divided by the width, and the area is $s^2$ whatever the ratio is:

$$\frac{h}{w} = q, \quad w \cdot h = s^2$$

**Write `make_anchors(rows, cols, stride, scales, ratios)`.** `scales` and `ratios` are 1-D float arrays. Return two arrays:

- the anchors, of shape `(rows * cols * S * R, 4)`, where `S` and `R` are the numbers of scales and ratios. Each row is `x1, y1, x2, y2`, the left, top, right and bottom edges, not cut at the edge of the photo;
- a 1-D array of flags, true if the anchor lies inside the photo. Touching the edge is inside, and so is sticking out by at most `0.000001`.

**Order:** row 0 of the grid first, then row 1, and so on. In a row, column 0 first. In a cell, all ratios of the first scale, then all ratios of the second, with scales and ratios in the order given.

The program around your function reads the cases and prints the results.
