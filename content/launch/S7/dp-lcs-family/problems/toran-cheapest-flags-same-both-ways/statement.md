Add letters to a string, at the smallest total price, so that it reads the same both ways.

The string `s` is a row of flags, one letter for each colour.

- You may add new flags anywhere, at the ends or in between.
- You may not remove or move a flag.
- Each colour has its own price for one new flag.

**Return the smallest total price of the flags you must add.** If `s` already reads the same both ways, the price is `0`.

Write the function `cheapestMirror(price, s)` (in Python and C: `cheapest_mirror`), where `price` has 26 numbers for the colours `a` to `z`.
