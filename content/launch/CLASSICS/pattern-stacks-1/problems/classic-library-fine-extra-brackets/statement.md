Say whether an arithmetic expression has at least one useless pair of brackets. Each value is one lowercase letter, and the expression uses `+`, `-`, `*`, `/` and round brackets. It is always correct.

A pair of brackets is **useless** if what is inside it is only one letter, as in `(a)`, or is only one more bracketed part, as in `((a+b))`. All other pairs are kept, even if the rules of arithmetic would allow removing them.

Write the function `uselessPair(s)` (in Python and C: `useless_pair`) that returns true if there is one.
