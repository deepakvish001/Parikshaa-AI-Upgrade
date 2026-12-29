**Return the exact value of `a / b` as a decimal string.** `a` or `b` can be negative.

If the digits after the point go on for ever, a block of them repeats: write that block **once, inside brackets**, starting it as early as possible. For example, `1/6` is `0.1(6)`.

If the division ends, write no brackets and no extra zeros; a whole result has no point (`8/4` is `2`). A negative value starts with `-`; zero is `0`.

Write the function `toDecimal(a, b)` (in Python and C: `to_decimal`).
