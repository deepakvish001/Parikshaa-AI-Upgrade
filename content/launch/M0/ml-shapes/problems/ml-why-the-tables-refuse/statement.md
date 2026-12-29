Looking only at two shapes, say whether an operation fits them, and if not, which axes clash.

A **shape** is a tuple of sizes, one per axis; axes are counted from 0.

- `matmul` (matrix product): both shapes have 2 axes here. Axis 1 of the first must have the same size as axis 0 of the second. Shapes `(p, q)` and `(q, s)` give `(p, s)`.
- `concatenate` (joining along `axis`): both must have the same number of axes, and on every axis **except** `axis` the sizes must be equal. The result has the same sizes, and on `axis` the two sizes are added. `axis` may be negative: `-1` is the last axis, `-2` the one before it.

**Write `check_shapes(op, a, b, axis)`.** `op` is `"matmul"` or `"concatenate"`, `a` and `b` are tuples, and `axis` is `None` for `matmul`.

**Return two things:**

- `"fits"` and the shape of the result, if possible;
- `"clash"` and a list of pairs `(i, j)`, if not: axis `i` of `a` should equal axis `j` of `b`, but does not. Give **all** such pairs, smallest `i` first. If the two have different numbers of axes, the list is empty.

A size of 1 gets no special treatment. The surrounding program reads the cases and prints the results.
