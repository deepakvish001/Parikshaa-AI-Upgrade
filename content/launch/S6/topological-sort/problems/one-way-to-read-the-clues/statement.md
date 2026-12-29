Tell whether there is no valid order of `n` notes, exactly one, or more than one.

- A rule `u v` means: note `u` must be read before note `v`.
- A reader takes one note at a time.
- A **valid order** reads all `n` notes and breaks no rule.

**Say which of the three cases it is.** If there is exactly one order, give it. If there is more than one, give the first step (counting from 1) at which a reader has **two or more** notes to choose from.

Write the function `readingOrder(n, rules)` (in Python and C: `reading_order`).
