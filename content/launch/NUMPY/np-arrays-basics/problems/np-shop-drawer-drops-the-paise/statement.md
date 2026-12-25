A shopkeeper notes every change in her cash drawer in rupees, with paise. A plus entry is money put in, a minus entry is money taken out. Her old account book has no space for paise, so it **keeps only the rupee part of each entry and drops the paise**: `7.75` becomes `7`, and `-7.75` becomes `-7`.

**Write `drop_paise(x)`.** `x` is a 1-D NumPy array of dtype `float64`. Return a tuple `(whole, total)`:

- `whole` is a new array of dtype `int64` with the rupee part of every entry, in the same order;
- `total` is the sum of the numbers in `whole`, as an integer.

Do not change `x`. The program around your function reads the cases, calls it and prints both results.
