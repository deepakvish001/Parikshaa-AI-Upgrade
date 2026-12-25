An astrologer computes the lucky day from a formula made of whole numbers and three operations: `+`, `*` and `^` (power). The result can be far too large to write down, so he only needs its remainder modulo `m`, the number of days in his cycle.

The formula is given in **postfix** order, as a list of `n` tokens. Read the tokens from left to right, keeping a stack:

- a number is pushed onto the stack;
- an operation takes off the top value `y`, then the next value `x`, and pushes `x + y`, `x * y` or `x^y`.

At the end the stack holds one value, the value of the formula.

**Find the value of the formula modulo `m`.** All steps are done with exact whole numbers; only the final result is reduced.

Write the function `almanacValue(m, tokens)` (in Python and C: `almanac_value`) that returns this remainder.
