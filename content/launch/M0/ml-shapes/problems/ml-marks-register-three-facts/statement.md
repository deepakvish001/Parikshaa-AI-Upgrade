A school keeps marks in NumPy **arrays**. An array is a box of numbers in neat order. Every direction in which you can count is called an **axis**.

- One mark, like `72`, has no axis. It is a **scalar**.
- One child's marks, `[72, 65, 90]`, have 1 axis. This is a **vector**.
- A class table, one row for each child, has 2 axes. This is a **matrix**.
- Several tables of the same kind, kept together, have 3 axes or more. This is a **batch**.

Three facts describe any array:

- `ndim`: how many axes it has.
- `shape`: how many places each axis has, the outermost axis first. A table of 2 rows and 3 columns has shape `(2, 3)`.
- `size`: how many numbers it holds in all. For three axes with $s_0$, $s_1$ and $s_2$ places:

$$\text{size} = s_0 \cdot s_1 \cdot s_2$$

**Write `three_facts(a)`.** `a` is a NumPy array. Return its `ndim`, its `shape` (a tuple) and its `size`, in this order.

A scalar has shape `()` and size 1. An empty list `[]` has shape `(0,)` and size 0. The program around your function reads the arrays and prints the results.
