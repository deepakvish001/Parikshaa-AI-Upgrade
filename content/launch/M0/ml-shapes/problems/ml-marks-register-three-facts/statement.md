For a NumPy **array**, return its number of axes, its shape and its size.

An **axis** is a direction you can count in:

- One mark such as `72` has no axis: a **scalar**.
- `[72, 65, 90]` has 1 axis: a **vector**.
- A class table, one row per child, has 2 axes: a **matrix**.
- Several such tables kept together have 3 axes or more: a **batch**.

The three facts:

- `ndim`: how many axes it has.
- `shape`: how many places each axis has, outermost first. A table of 2 rows and 3 columns has shape `(2, 3)`.
- `size`: how many numbers it holds in all. For three axes with $s_0$, $s_1$ and $s_2$ places:

$$\text{size} = s_0 \cdot s_1 \cdot s_2$$

**Write `three_facts(a)`.** `a` is a NumPy array.

**Return its `ndim`, its `shape` (a tuple) and its `size`, in this order.**

A scalar has shape `()` and size 1. An empty list `[]` has shape `(0,)` and size 0. The surrounding program reads the arrays and prints the results.
