A net with one hidden layer reads a point $(x, y)$ of the plane and gives one number:

$$f(x, y) = \sum_{j=1}^{n} c_j \cdot \max(0, \; u_j x + v_j y + b_j)$$

All weights are whole numbers. Any of them may be 0, and nothing is promised about how the units lie to each other.

The graph of $f$ is made of flat parts, joined along bends. Three counts describe it:

- A **bend line** is a straight line that goes on without end in both directions and on which $f$ has no gradient at any point.
- A **corner** is a point that lies on two or more bend lines.
- A **flat piece** is a connected open part of the plane, as large as possible, on which $f$ has a gradient at every point. (There the gradient is the same everywhere, so $f$ is one flat formula. Two pieces with the same formula that do not touch along a side are still two pieces.)

**Write `flat_pieces(w, b, c)`.** `w` is an int64 array of shape `(n, 2)` with the rows $(u_j, v_j)$; `b` and `c` are int64 arrays of length `n`. Return three whole numbers: the number of bend lines, the number of corners and the number of flat pieces. If $f$ has no bend at all, the whole plane is one piece. Do not change the inputs.

The counts must be exact.
