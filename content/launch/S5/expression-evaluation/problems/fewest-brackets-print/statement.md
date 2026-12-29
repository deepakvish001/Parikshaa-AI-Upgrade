Rewrite each postfix line in infix with as few brackets as possible.

Infix is read with these rules:

- `^` is done first, then `*` and `/`, then `+` and `-`.
- `+`, `-`, `*` and `/` group **left to right**: `a-b-c` means `(a-b)-c`, `a/b*c` means `(a/b)*c`.
- `^` groups **right to left**: `a^b^c` means `a^(b^c)`.
- Whatever is inside a bracket is one operand.

There are `t` lines. Operands are single lowercase letters, operators are `+ - * / ^`, and `ab-` means `a - b`.

**For each line, print the infix with the fewest brackets that reads as exactly the same expression**: every operator has the same two operands in the same order. Algebra does not count: `abc++` must stay `a+(b+c)`, because `a+b+c` is read as `(a+b)+c`. Write no spaces.

Write `fewestBrackets(s)` (in Python and C: `fewest_brackets`). Lines can be very long and deeply nested, so do not use recursion.
