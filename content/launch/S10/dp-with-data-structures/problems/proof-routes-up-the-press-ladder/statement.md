A printing press has `n` workers. Worker `1` is the owner. Every other worker `i` reports to one senior `p[i] < i`, so the workers form a tree.

There are `m` offers of work. An offer `u v w` means: a proof sheet starts at worker `u` and goes up, senior by senior, to worker `v`, where `v` is `u` or someone above `u`. It pays `w` rupees. Everyone from `u` to `v`, both included, is busy with it.

The press may take any offers, but **no worker may be busy with two of them. Find the largest total pay.**

Write the function `bestRoutes(n, p, offers)` (in Python and C: `best_routes`).
