Lay anchor boxes of every scale and ratio over a grid, and flag those inside the photo.

The grid has `rows` × `cols` cells of `stride` × `stride` pixels, so the photo is `cols * stride` wide and `rows * stride` high. The middle of the cell in row $r$, column $c$, both counted from 0, is

$$c_x = (c + 0.5) \cdot \text{stride}, \quad c_y = (r + 0.5) \cdot \text{stride}$$

Each cell gets one anchor per **scale** $s$ and **ratio** $q$ (height over width), all with that middle, with area $s^2$:

$$\frac{h}{w} = q, \quad w \cdot h = s^2$$

**Write `make_anchors(rows, cols, stride, scales, ratios)`.** `scales`, `ratios` are 1-D float arrays. Return:

- anchors `(rows * cols * S * R, 4)` (`S`, `R` the numbers of scales and ratios), each row `x1, y1, x2, y2`, not cut at the photo edge;
- 1-D flags, true if the anchor lies inside the photo. Touching the edge is inside, and so is sticking out by at most `0.000001`.

**Order:** grid row 0 first, then row 1, and so on; within a row column 0 first; within a cell all ratios of the first scale, then of the second, in the given order.
