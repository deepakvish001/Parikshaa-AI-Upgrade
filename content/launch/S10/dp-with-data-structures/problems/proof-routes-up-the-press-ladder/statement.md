Pick offers on a tree of workers so that the total pay is as large as possible and no worker is used twice.

- `n` workers form a tree. Worker `1` is the owner. Every other worker `i` reports to one senior `p[i] < i`.
- There are `m` offers `u v w`: work starts at `u` and goes up, senior by senior, to `v`, where `v` is `u` or above `u`. It pays `w` rupees.
- Everyone from `u` to `v`, both included, is busy with it.

**No worker may be busy with two chosen offers. Find the largest total pay.**

Write the function `bestRoutes(n, p, offers)` (in Python and C: `best_routes`).
