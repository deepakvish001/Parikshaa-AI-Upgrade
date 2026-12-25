The reading room of the State Archive keeps one entry slip for every visit. The slips lie in order, numbered `1` to `n`, and slip `i` shows the reader number `a[i]`.

An auditor reads the slips one by one, starting at slip `l`, towards slip `n`. He ignores all earlier slips. A reader becomes a **regular** at the moment the auditor reads that reader's **second** slip. Later slips of the same reader change nothing.

You get `q` separate questions, each with `l` and `k`.

**For every question, find the number of the slip at which the auditor meets his k-th regular, or `-1` if he finishes with fewer than k regulars.**

Write the function `regularSlip(n, a, q, l, k)` (in Python and C: `regular_slip`) that returns the answers in order.
