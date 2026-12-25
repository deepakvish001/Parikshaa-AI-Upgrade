A courier counter prints a long digit code on every parcel. On one label, exactly one digit is smudged and shows as `?`.

A code is **valid** by this rule. Number the positions from the **right** end, starting at `1`. A digit at position `3, 6, 9, ...` is multiplied by `3`, and then the digits of that product are added once (for example `8` becomes `24`, which counts as `2 + 4 = 6`). Every other digit counts as itself. The code is valid when the total of all counted values is divisible by `10`.

**Find the smallest digit that can replace `?` to make the code valid, and how many different digits can do it.** If no digit works, the answer is `-1` and `0`.

Write the function `fitDigit(code)` (in Python and C: `fit_digit`) that returns the smallest digit and the count.
