A detective must open a safe whose code `x` is one of `1` to `n`. The only test is `ask(y)`, which returns true if `x ≤ y`.

The two answers do not cost the same. A **true** answer drains `a` units of the dial's battery. A **false** answer sets off the alarm and drains `b` units. The battery holds `budget` units, and `budget` is exactly the smallest amount with which every code from 1 to n can always be found. If the units used go above `budget`, the program ends with `Too many questions`.

**Find the code `x`.** Write the function `findCode(n, a, b, budget)` (in Python and C: `find_code`). The judge runs it once for each of `t` safes.
