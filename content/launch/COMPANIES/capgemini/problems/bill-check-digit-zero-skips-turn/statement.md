A grocery shop prints bills. To catch typing mistakes, it adds one **check digit** at the end of every bill number `x`.

The digits of `x` are read **from right to left**. Every **non-zero** digit gets a weight, in turn: `1`, `2`, `3`, then again `1`, `2`, `3`, and so on. A digit `0` gets no weight and **does not use up a turn**: the next non-zero digit gets the weight that was waiting.

Multiply each non-zero digit by its weight. If the product has two digits, replace it by the **sum of those two digits** (for example `21` becomes `3`). Add all these values to get `s`.

**The check digit is the smallest digit `d` from 0 to 9 such that `s + d` is a multiple of 10.** Find it for each of `t` bill numbers.

Write the function `checkDigit(x)` (in Python and C: `check_digit`) that returns `d`.
