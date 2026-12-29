Find the value of a huge postfix formula modulo `m`.

The formula is a list of `n` tokens, built from whole numbers, `+`, `*` and `^` (power). Read them left to right with a stack:

- a number is pushed;
- an operation pops the top value `y`, then the next `x`, and pushes `x + y`, `x * y` or `x^y`.

At the end one value is left: the value of the formula. It can be far too large to write down.

**Find the value of the formula modulo `m`.** All steps use exact whole numbers; only the final result is reduced.

Write the function `almanacValue(m, tokens)` (in Python and C: `almanac_value`) that returns this remainder.
