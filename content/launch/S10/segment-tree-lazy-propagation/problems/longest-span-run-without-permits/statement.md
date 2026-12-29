As permits open and close, find the longest run of free spans inside `l..r`.

A line has `n` spans in a row. A **permit** covers all spans from `l` to `r`, and many permits may cover the same span. A span is **free** when no open permit covers it. At the start none is open.

`q` entries arrive:

- `1 l r`: a new permit on spans `l` to `r` is opened.
- `2 l r`: one open permit with exactly this `l` and `r` is closed. Such a permit always exists.
- `3 l r`: looking only at spans `l` to `r`, what is the largest number of free spans **next to each other**?

**Answer every entry of type 3.**

Write the function `freeStretch(n, ops)` (in Python and C: `free_stretch`) that returns the answers in order.
