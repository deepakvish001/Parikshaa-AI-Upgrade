Print each postfix expression in prefix form.

In **postfix** the operator comes after its two operands (`ab-` is `a - b`); in **prefix** it comes before them (`-ab`). Each operand is one lowercase letter, and the operators are `+`, `-`, `*`, `/` and `^`. No brackets are needed: `abc*+` is `a + (b * c)`, in prefix `+a*bc`.

There are `t` postfix lines. **For each line, print the same expression in prefix.** Every operator keeps its own two operands in the same left-right order. Do not simplify and do not reorder operands, even for `+` and `*`.

Write `toPrefix(s)` (in Python and C: `to_prefix`).
