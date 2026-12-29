Slips lie in order, numbered `1` to `n`, and slip `i` shows the reader number `a[i]`. An auditor reads them from slip `l` towards slip `n`, ignoring earlier ones. A reader becomes a **regular** at the moment that reader's **second** slip is read; later slips of the same reader change nothing.

**For each of `q` separate questions `l`, `k`, find the number of the slip at which the auditor meets his k-th regular, or `-1` if he finishes with fewer than k regulars.**

Write the function `regularSlip(n, a, q, l, k)` (in Python and C: `regular_slip`) that returns the answers in order.
