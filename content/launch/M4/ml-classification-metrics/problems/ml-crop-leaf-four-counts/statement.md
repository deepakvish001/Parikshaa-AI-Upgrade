Count the four boxes of truth against guess for 0/1 arrays.

`1` means sick, `0` healthy. Each leaf has a truth and a guess:

| | guess 0 | guess 1 |
|---|---|---|
| **truth 0** | healthy, and the app said so | healthy, but the app said sick |
| **truth 1** | sick, but the app said healthy | sick, and the app said so |

This is a **confusion matrix**.

**Write `leaf_table(truth, guess)`.** Both are 1-D NumPy arrays of 0 and 1, same length.

**Return a 2 by 2 table of whole numbers:** row is truth, column is guess; an empty box is 0.

Three tools:

- `a == 1` gives `True` or `False` for each value (a mask).
- `p & q` joins masks. Bracket each comparison: `(a == 1) & (b == 0)`.
- `mask.sum()` counts `True` values.

The surrounding program reads the cases and prints the tables.
