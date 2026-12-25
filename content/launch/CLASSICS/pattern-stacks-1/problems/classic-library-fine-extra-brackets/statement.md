The school librarian writes the late-fine formula in her register. Each value is one lowercase letter, and the formula uses `+`, `-`, `*`, `/` and round brackets. It is always a correct expression, but she often adds brackets that are not needed.

A pair of brackets is **useless** if what is inside it is only one letter, as in `(a)`, or is only one more bracketed part, as in `((a+b))`. All other pairs are kept, even if the rules of arithmetic would allow removing them.

**Say whether the formula has at least one useless pair.**

Write the function `uselessPair(s)` (in Python and C: `useless_pair`) that returns true if there is one.
