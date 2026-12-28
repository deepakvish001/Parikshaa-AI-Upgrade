A rangoli is drawn on a grid of dots, and each dot holds a number for the amount of powder. The floor around it goes on in every direction, and every dot of the floor holds the same number `fill`.

A stencil is a small table of weights. Its holes need not be next to each other. The settings come in pairs, first for the rows and then for the columns:

- **pad** $(p_h, p_w)$: add $p_h$ rows of floor above and below, and $p_w$ columns of floor on the left and right. Every added number is `fill`, not 0;
- **stride** $(s_h, s_w)$: move the stencil $s_h$ rows down or $s_w$ columns to the right at a time;
- **dilation** $(d_h, d_w)$: neighbouring holes lie $d_h$ rows or $d_w$ columns apart, so 1 means side by side.

Call the padded grid $P$ and the weights $K$, of size $k_h \times k_w$. The stencil is not turned. Counting from 0, the output is

$$Y[r, c] = \sum_{i=0}^{k_h - 1} \sum_{j=0}^{k_w - 1} K[i, j] \cdot P[r s_h + i d_h, \; c s_w + j d_w]$$

for every $r$ and $c$ where all holes lie inside $P$. Along a side of $n$ dots that gives this many values:

$$\left\lfloor \frac{n + 2p - d(k - 1) - 1}{s} \right\rfloor + 1$$

**Write `stencil_pass(grid, weights, stride, pad, dilation, fill)`.** `grid` and `weights` are 2-D integer arrays, rows first. `stride`, `pad` and `dilation` are pairs (rows, columns) and `fill` is a whole number. Return the 2-D array $Y$. The stencil always fits at least once. Do not change the inputs.

The largest cases need about 70 million products, so four loops in plain Python are too slow. The program around your function reads the cases and prints the results.
