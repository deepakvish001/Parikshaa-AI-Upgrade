**Write the function `result_shape(a, b)`.** `a` and `b` are tuples of Python integers (a shape may be `()`, the shape of a single number). Return the shape of `x + y` for arrays `x` of shape `a` and `y` of shape `b`, as a tuple of integers, or `None` if NumPy cannot add them. Some shapes are far too big to create.

The rule: line the two shapes up **from the right**. A missing place on the left counts as `1`. In every place the two sizes must be equal, or one of them must be `1`; then the result takes the **other** size. A size can be `0`.

The functions `np.broadcast_shapes` and `np.broadcast` are switched off in this problem.
