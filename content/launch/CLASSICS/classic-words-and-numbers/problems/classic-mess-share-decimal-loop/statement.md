The hostel mess splits an amount of `a` rupees equally among `b` accounts. `a` or `b` can be negative (a refund or a correction). The notice board wants the exact value of `a / b` as a decimal, not a rounded one.

**Return `a / b` as a string.** If the digits after the point go on for ever, a block of them repeats: write that block **once, inside brackets**, starting it as early as possible. For example, `1/6` is `0.1(6)`.

If the division ends, write no brackets and no extra zeros; a whole result has no point (`8/4` is `2`). A negative value starts with `-`; zero is `0`.

Write the function `toDecimal(a, b)` (in Python and C: `to_decimal`).
