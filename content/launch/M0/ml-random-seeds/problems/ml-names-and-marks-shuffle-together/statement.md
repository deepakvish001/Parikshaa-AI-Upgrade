A teacher keeps a class in two arrays:

- `names` has shape `(n,)`: one name for each child.
- `marks` has shape `(n, d)`: one row for each child, one column for each of `d` subjects.

Row `i` of `marks` belongs to `names[i]`. The list is in order of marks, so the teacher wants to **shuffle** it: put the children in a random order. Every child must keep their own marks.

A random order of the row numbers `0` to `n − 1` is called a **permutation**: every number comes exactly once. NumPy makes one from a **seed**, a whole number that fixes the random result:

`order = np.random.default_rng(seed).permutation(n)`

Use this call exactly once. Then **new row `i` is old row `order[i]`**. With `order = [2, 0, 1]`, old row 2 comes first, then old row 0, then old row 1.

**Write `shuffle_together(names, marks, seed)`.** Return the names in the new order and the marks in the new order, as two arrays. Do not change the inputs.

The program around your function reads the cases and prints the new list.
