Find how many rounds it takes to evaluate a formula when all ready operations run together.

Each operation (one of the binary operators `+ - * / ^`, or a unary minus) is one job. In a round, every job whose inputs are known is done. Letters are known before round 1. So `a+b*c` needs 2 rounds (`b*c` in round 1, then the `+`), and so does `(a+b)*(c-d)`.

- Operands are single lowercase letters.
- A `-` is **unary** where an operand should start: at the start, after `(`, or after an operator.
- Order: `^` first, then unary minus, then `*` `/`, then `+` `-`. So `-a^b` is `-(a^b)`, `-a*b` is `(-a)*b`, `a*-b` is `a*(-b)`.
- `+ - * /` group left to right; `^` right to left: `a^b^c` is `a^(b^c)`.

**For each of `t` formulas, print the number of rounds.** A single letter needs `0`.

Write `countRounds(s)` (in Python and C: `count_rounds`). Formulas can be nested tens of thousands deep: use stacks, not recursion.
