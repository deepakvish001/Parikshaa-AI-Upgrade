At the inter-house cricket league of Navodaya Vidyalaya, Pillai sir keeps the score on an old machine from the 1980s. The machine takes its sums in **prefix** form (also called Polish notation): every operator is written **before** its two operands.

So `- 9 4` means `9 - 4`, and `* + 2 3 4` means `(2 + 3) * 4`. No brackets are ever needed, because each operator tells you where its operands are: the first complete expression after it is the **left** operand, and the next complete expression is the **right** operand.

You get `t` lines. Each line is one prefix expression. Its tokens are separated by single spaces. A token is either a whole number from `0` to `1000000` or one of the operators `+`, `-`, `*`. **For each line, print the value of the expression.**

Write a function `evaluatePrefix(tokens)` (in Python and C: `evaluate_prefix`) that returns the value of one line.

Two things to watch:

- The order matters: `- 9 4` is `5`, not `-5`.
- A number can have many digits, and the values on the way can be as big as `10^18` or as small as `-10^18`. Use 64-bit integers (`long long` in C++ and C, `long` in Java, `BigInt` in JavaScript).
