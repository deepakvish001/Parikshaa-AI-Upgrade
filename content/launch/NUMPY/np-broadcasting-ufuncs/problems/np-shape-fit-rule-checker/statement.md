A festival team keeps its light settings in NumPy arrays. Before adding two arrays, they want to know whether NumPy will accept the two shapes, and what shape comes out. Some shapes are far too big to create.

**Write the function `result_shape(a, b)`.** `a` and `b` are tuples of Python integers (a shape may be the empty tuple `()`, the shape of a single number). Return the shape of `x + y` for arrays `x` of shape `a` and `y` of shape `b`, as a tuple of integers. Return `None` if NumPy cannot add them.

The rule: line the two shapes up **from the right**. A missing place on the left counts as `1`. In every place the two sizes must be equal, or one of them must be `1`; then the result takes the **other** size. A size can be `0`.

The functions `np.broadcast_shapes` and `np.broadcast` are switched off in this problem.
