Two workshops have number templates: the first has `a`, the second has `b`. A **pattern** of a workshop is the XOR of any set of its own templates (the empty set gives `0`). **Find the largest pattern that both workshops can make.**

- Each workshop may choose its own set.
- A template cannot be used twice in one pattern, and using it twice would cancel anyway.
- There are several independent cases.

Write the function `widestCommon(a, b)` (in Python and C: `widest_common`).
