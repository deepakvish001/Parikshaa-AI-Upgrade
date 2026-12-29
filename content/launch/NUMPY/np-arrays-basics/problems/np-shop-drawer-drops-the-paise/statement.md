**Write `drop_paise(x)`.** `x` is a 1-D NumPy array of dtype `float64`. Return a tuple `(whole, total)`:

- `whole` is a new array of dtype `int64` with the rupee part of every entry, in the same order: the paise are dropped, so `7.75` becomes `7`, and `-7.75` becomes `-7`;
- `total` is the sum of the numbers in `whole`, as an integer.

Do not change `x`. The program around your function reads the cases, calls it and prints both results.
