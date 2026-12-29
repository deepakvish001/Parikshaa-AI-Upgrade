**Answer every question, and find how many notes were thrown away.**

A factory has `n` sealed boxes of unknown weight. Lines are written in a register one after another:

- `1 a b w` is a **note**: box `b` is exactly `w` grams heavier than box `a` (a negative `w` means lighter).
- `2 a b` is a **question**: how much heavier is box `b` than box `a`?

A note that **cannot be true together with the notes kept before it** is thrown away. Every other note is kept, even if it says nothing new. A question uses only the notes kept before it. If they do not fix the answer, the answer is `?`.

Write `weighBoxes(n, lines)` (in Python and C: `weigh_boxes`).
