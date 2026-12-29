In **postfix** the operator comes after its two operands: `8 3 -` means `8 - 3`, and `2 + 3 * 4` is `2 3 4 * +`. Read the tokens left to right with a stack: push a number; on an operator pop `b`, then `a`, and push `a op b`. One number is left at the end.

**For each of `t` expressions, whose tokens are numbers or `+`, `-`, `*`, print its value.**

Write a function `evaluatePostfix(tokens)` (in Python and C: `evaluate_postfix`) that returns it.

Watch the order: `10 3 -` is `7`, not `-7`. Input numbers are small, but values on the stack can reach `10^18`: use 64-bit integers (`long long` in C++ and C, `long` in Java, `BigInt` in JavaScript).
