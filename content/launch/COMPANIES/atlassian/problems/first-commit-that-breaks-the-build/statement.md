Find the first commit after which a compile dependency lies on a cycle. An app has `n` modules, numbered `1` to `n`, and at first no module needs any other. Then `m` commits are merged one by one. Commit `i` adds one link: module `u` needs module `v`. The link has a type `t`:

- `t = 1`: a **compile** link. `v` must be fully built before `u` can be built.
- `t = 0`: a **run-time** link. `u` only calls `v` when the app runs.

A loop of run-time links only is fine: those modules are shipped together. The build **breaks** as soon as some compile link lies on a loop, that is, its `v` needs its `u` again through links of any type. A compile link from a module to itself is also a loop.

**Find the number of the first commit after which the build is broken, or `0` if it never breaks.**

Write the function `firstBreak(n, m, u, v, t)` (in Python and C: `first_break`).
