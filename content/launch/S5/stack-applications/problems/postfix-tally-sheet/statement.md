On sports day, Meera ma'am keeps the house points on an old calculator that works in **postfix**. In postfix the operator comes after its two operands: `8 3 -` means `8 - 3`, and `2 + 3 * 4` is written `2 3 4 * +`. There are no brackets; the order of the tokens decides what is worked out first.

To evaluate postfix, read the tokens from left to right with a stack of numbers:

- a number is pushed on the stack;
- an operator pops the top number `b`, then the next number `a`, and pushes `a op b`.

At the end exactly one number is left on the stack. That is the value.

You get `t` expressions. Each token is a number or one of `+`, `-`, `*`. **For each expression, print its value.**

Write a function `evaluatePostfix(tokens)` (in Python and C: `evaluate_postfix`) that returns the value of one expression.

Watch the order: in `10 3 -` the value is `7`, not `-7`. The numbers in the input are small, but the values on the stack can be as big as `10^18`, so use 64-bit integers (`long long` in C++ and C, `long` in Java, `BigInt` in JavaScript).
