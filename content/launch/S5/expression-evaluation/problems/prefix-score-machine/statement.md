Print the value of each expression written in **prefix** form, where every operator comes **before** its two operands.

So `- 9 4` means `9 - 4`, and `* + 2 3 4` means `(2 + 3) * 4`. The first complete expression after an operator is its **left** operand, the next is the **right** one.

There are `t` lines, each one expression, tokens separated by single spaces. A token is a whole number from `0` to `1000000` or `+`, `-`, `*`.

**For each line, print the value.**

Write `evaluatePrefix(tokens)` (in Python and C: `evaluate_prefix`).

Order matters: `- 9 4` is `5`, not `-5`. Values on the way can be `10^18` or `-10^18`: use 64-bit integers (`long long` in C++ and C, `long` in Java, `BigInt` in JavaScript).
