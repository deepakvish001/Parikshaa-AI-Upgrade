Given an array's shape, return the shape of its sum along one axis.

An **axis** is one direction of an array. **Summing along an axis** adds up all its places so that they become one. For a table of shape `(3, 5)` (3 children, 5 subjects):

- Sum along axis 0: 5 totals are left, shape `(5,)`.
- Sum along axis 1: 3 totals are left, shape `(3,)`.

Two more NumPy rules:

- A **negative axis** counts from the end: `-1` is the last axis, `-2` the one before it.
- With `keepdims=True` the folded axis stays with 1 place: `(3, 5)` summed along axis 0 becomes `(1, 5)`.

**Write `shape_after_sum(shape, axis, keep)`.** `shape` is a tuple of whole numbers, `axis` is a whole number, and `keep` is `True` or `False` (the value of `keepdims`).

**Return the shape of the sum as a tuple.** If the only axis folds away, the answer is `()`.

You get only the shape. Some arrays would be far too big for any computer, so do not build them. The surrounding program reads the cases and prints the results.
