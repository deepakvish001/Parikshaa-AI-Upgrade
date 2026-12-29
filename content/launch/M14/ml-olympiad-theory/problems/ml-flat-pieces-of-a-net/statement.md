For a one-hidden-layer ReLU net on the plane, count its bend lines, corners and flat regions exactly.

**Write `flat_pieces(w, b, c)`.** `w` int64 `(n, 2)`, rows $(u_j, v_j)$; `b`, `c` int64 length `n`:

$$f(x, y) = \sum_{j=1}^{n} c_j \cdot \max(0, \; u_j x + v_j y + b_j)$$

All weights are whole numbers; any may be 0, and nothing is promised about how units lie.

- A **bend line** is a straight line, unbounded both ways, where $f$ has no gradient at any point.
- A **corner** is a point on two or more bend lines.
- A **flat piece** is a connected open region, as large as possible, where $f$ has a gradient everywhere (so $f$ is one flat formula there). Pieces with the same formula not touching along a side are still two.

**Return three whole numbers:** bend lines, corners and flat pieces. With no bend at all the plane is one piece. Counts must be exact. Do not change the inputs.
