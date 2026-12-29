A network has `n` computers and `m` two-way links. A link is a **cable** (type `0`) or a **radio** link (type `1`). **Find the fewest hops from computer `1` to computer `n`, or print `-1` if it cannot be done.**

- A report travels over one link at a time.
- It **may never use two radio links one right after the other**.
- It may visit a computer again, and may use a link again, also straight back the way it came.

Write the function `fewestHops(n, links)` (in Python and C: `fewest_hops`) that returns this number.
