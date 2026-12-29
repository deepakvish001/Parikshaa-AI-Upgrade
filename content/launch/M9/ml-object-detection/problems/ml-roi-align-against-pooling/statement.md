For each box on a feature map, produce a fixed-size table two ways: RoI pooling (rounds to cells) and RoI align (never rounds).

`fmap` is `(C, H, W)`; one cell stands for `stride` × `stride` pixels. `boxes` `(R, 4)` rows `x1, y1, x2, y2` in **pixels** (`x` along columns). In map units an edge is pixel / `stride`. Cell of row $r$ covers $r$ to $r + 1$, middle $r + 0.5$; columns likewise.

**Pooled.** Round outwards: first row $\lfloor y_1 / \text{stride} \rfloor$, end row $\lceil y_2 / \text{stride} \rceil$ (excluded), columns alike. With $h$ rows, bin $i$ of `out_h` covers rows $\lfloor i \cdot h / \text{out\_h} \rfloor$ up to, not including, $\lceil (i + 1) \cdot h / \text{out\_h} \rceil$ from the first row; columns likewise with `out_w`. The value is the **largest** cell of the bin. Bins may share cells.

**Aligned.** Cut the unrounded box into `out_h` × `out_w` equal bins. Put `s` × `s` points in each, at fractions $\frac{k + 0.5}{s}$ along each side, $k = 0, \dots, s - 1$. The map's value at a point is linearly interpolated from the **middles** of the four cells around it. A point beyond the outermost middles is first moved to the nearest middle line. The bin's value is the **mean** of its points.

**Write `region_two_ways(fmap, boxes, stride, out_h, out_w, s)`** returning `pooled` and `aligned`, both `(R, C, out_h, out_w)`. Do not change the inputs.
