A class table has shape `(3, 5)`: 3 children and 5 subjects. An **axis** is one direction of the table. Axis 0 goes over the children, axis 1 goes over the subjects.

To **sum along an axis** means: add up all the places of that axis, so that they become one. The axis folds away.

- Sum along axis 0: the children are added up. 5 totals are left, one for each subject. The new shape is `(5,)`.
- Sum along axis 1: the subjects are added up. 3 totals are left, one for each child. The new shape is `(3,)`.

Two more rules of NumPy:

- A **negative axis** counts from the end: `-1` is the last axis, `-2` the one before it.
- With `keepdims=True` the folded axis is not removed. It stays with 1 place: `(3, 5)` summed along axis 0 becomes `(1, 5)`.

**Write `shape_after_sum(shape, axis, keep)`.** `shape` is a tuple of whole numbers, `axis` is a whole number, and `keep` is `True` or `False` (the value of `keepdims`). Return the shape of the sum as a tuple. If the only axis folds away, the answer is `()`.

You get only the shape, not the numbers. Some of these tables would be far too big for any computer, so do not build them. The program around your function reads the cases and prints the results.
