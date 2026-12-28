A farmer in Guntur takes photos of chilli leaves. A phone app looks at each photo and guesses: `1` means sick, `0` means healthy. Later an expert looks at the same leaves and writes down the truth, also as `1` or `0`.

Each leaf has one truth and one guess, so it falls into one of **four boxes**:

| | guess 0 | guess 1 |
|---|---|---|
| **truth 0** | healthy, and the app said so | healthy, but the app said sick |
| **truth 1** | sick, but the app said healthy | sick, and the app said so |

This table of counts is called a **confusion matrix**. It shows how often the app is wrong, and also in which way.

**Write `leaf_table(truth, guess)`.** Both inputs are 1-D NumPy arrays of 0 and 1 with the same length. Return a table with 2 rows and 2 columns of whole numbers. The row is the truth and the column is the guess. A box with no leaf holds 0.

Three small tools are enough:

- `a == 1` looks at every value of the array `a` and gives `True` or `False` for each one. Such an array is called a mask.
- `p & q` joins two masks. It is `True` only where both are `True`. Put each comparison in brackets: `(a == 1) & (b == 0)`.
- `mask.sum()` counts the `True` values, because `True` counts as 1 and `False` as 0.

The program around your function reads the cases and prints the tables.
