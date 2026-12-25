A company campus has `n` computers and `m` links. Every link joins two computers and works in both directions. A link is a **cable** (type `0`) or a **radio** link (type `1`).

A report starts at computer `1` and must reach computer `n`. It travels over one link at a time. Radio links are weak: **the report may never use two radio links one right after the other.** A cable hop in between is enough.

The report may visit a computer again, and may use a link again, also straight back the way it came.

**Find the fewest hops needed to reach computer `n`, or print `-1` if it cannot be done.**

Write the function `fewestHops(n, links)` (in Python and C: `fewest_hops`) that returns this number.
