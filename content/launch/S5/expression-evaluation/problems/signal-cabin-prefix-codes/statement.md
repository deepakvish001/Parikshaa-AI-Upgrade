The signal cabin at Itarsi junction has two machines. The new computer writes every route rule in **postfix**: the operator comes **after** its two operands, so `ab-` means `a - b`. The old relay panel, which still sets the signals, only accepts **prefix**: the operator comes **before** its two operands, so the same rule must be typed as `-ab`.

Each operand is one lowercase letter (a track circuit). The operators are `+`, `-`, `*`, `/` and `^`. Neither form needs brackets: `abc*+` means `a + (b * c)`, and in prefix it is `+a*bc`.

You get `t` postfix lines. **For each line, print the same expression in prefix.** The expression must stay exactly the same: every operator keeps its own two operands, in the same left-right order. Do not simplify anything and do not reorder operands, even for `+` and `*`.

Write a function `toPrefix(s)` (in Python and C: `to_prefix`) that returns the prefix form of one line.
