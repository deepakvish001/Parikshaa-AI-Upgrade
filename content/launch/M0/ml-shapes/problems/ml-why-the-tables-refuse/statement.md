The school keeps its marks in many NumPy tables. When two tables do not fit together, NumPy stops with a **shape error**. You will write the helper that explains it, by looking only at the two shapes.

A **shape** is a tuple of sizes, one for each axis. Axes are counted from 0. There are two kinds of work:

- `matmul`, the matrix product. Both shapes have 2 axes here. Each row of the first table meets each column of the second, so axis 1 of the first must have the same size as axis 0 of the second. Shapes `(p, q)` and `(q, s)` give `(p, s)`.
- `concatenate`, joining along one axis called `axis`. Both must have the same number of axes. On every axis **except** `axis` the sizes must be equal. The result has the same sizes, and on `axis` the two sizes are added. `axis` may be negative: `-1` is the last axis, `-2` the one before it.

**Write `check_shapes(op, a, b, axis)`.** `op` is `"matmul"` or `"concatenate"`, `a` and `b` are tuples, and `axis` is `None` for `matmul`. Return two things:

- `"fits"` and the shape of the result, if the work is possible;
- `"clash"` and a list of pairs `(i, j)`, if not: axis `i` of `a` should be equal to axis `j` of `b`, but it is not. Give **all** such pairs, smallest `i` first. If the two have different numbers of axes, the list is empty.

A size of 1 gets no special treatment here. The program around your function reads the cases and prints the results.
