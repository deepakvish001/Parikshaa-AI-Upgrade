Choose the search order that makes the weighted sum of found times as small as possible.

- The `n` junctions form a tree. Junction `1` is the office. Every other junction `i` hangs from `p[i]` by a belt that takes `len[i]` seconds to walk, either way.
- Checking junction `i` takes `check[i]` seconds. The bag is there in `weight[i]` cases.
- The tracer starts at the office at second 0. **The first time she reaches a junction she checks it before anything else.**
- After walking down from `p[i]` to `i`, she may walk back up only when `i` and everything below it are checked. She chooses the belt order at every junction.
- `found[i]` is the second at which junction `i`'s check ends.

**Find the smallest possible sum of `weight[i] × found[i]` over all junctions.**

Write the function `leastTotal(n, weight, check, parent, len)` (in Python and C: `least_total`).
