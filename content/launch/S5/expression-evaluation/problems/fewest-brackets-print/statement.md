Joshi sir teaches class 8 maths at a government school in Nashik. The school buys one box of chalk a month, so he writes as few brackets on the blackboard as he can. His notebook has every expression in **postfix** (the operator comes after its two operands, so `ab-` means `a - b`), and he copies them to the board in normal **infix**.

Everyone in his class reads infix with these rules:

- `^` is done first, then `*` and `/`, then `+` and `-`.
- `+`, `-`, `*` and `/` group **left to right**: `a-b-c` means `(a-b)-c`, and `a/b*c` means `(a/b)*c`.
- `^` groups **right to left**: `a^b^c` means `a^(b^c)`.
- Brackets change the grouping: whatever is inside a bracket is one operand.

You get `t` postfix lines. Each operand is one lowercase letter, and the operators are `+ - * / ^`. **For each line, print the same expression in infix with the fewest brackets**, so that a student who reads it with the rules above gets exactly the same expression: every operator has the same two operands, in the same order.

Only the reading rules count, not algebra. For example the postfix `abc++` is `a+(b+c)`: the brackets must stay, because `a+b+c` would be read as `(a+b)+c`, which is a different expression (even though its value is the same). Write no spaces.

Write a function `fewestBrackets(s)` (in Python and C: `fewest_brackets`) that returns the infix form of one line. A line can be very long and very deeply nested, so do not use recursion.
