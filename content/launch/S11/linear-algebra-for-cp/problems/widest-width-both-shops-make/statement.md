Two workshops cut patterns with templates. Each template is a number. In one workshop, a **pattern** is the XOR of any set of its own templates (the empty set gives `0`). A template cannot be used twice in one pattern, and using it twice would cancel anyway.

The first workshop has the templates `a`, the second has the templates `b`. A customer wants the same pattern from both: each workshop may choose its own set.

**Find the largest pattern that both workshops can make.** There are several independent cases.

Write the function `widestCommon(a, b)` (in Python and C: `widest_common`).
