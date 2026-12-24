A treasure hunt has `n` notes. A rule `u v` means: note `u` must be read before note `v`. A reader takes one note at a time.

A **valid order** reads all `n` notes and breaks no rule. The organiser wants the hunt to have exactly one valid order.

**Tell whether there is no valid order, exactly one, or more than one.** If there is exactly one, give it. If there is more than one, give the first step (counting from 1) at which a reader has **two or more** notes to choose from.

Write the function `readingOrder(n, rules)` (in Python and C: `reading_order`).
