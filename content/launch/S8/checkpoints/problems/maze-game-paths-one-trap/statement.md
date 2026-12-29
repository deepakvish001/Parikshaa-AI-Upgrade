Count the right-and-up paths from `(0, 0)` to `(w, h)` that pass through at most one trap.

Each step goes either 1 to the right (`x` grows by 1) or 1 up (`y` grows by 1). There are `k` traps at different points. A path may pass through **at most one** trap. A path that passes through two or more traps fails.

Two paths are different if their steps differ somewhere.

**Return the number of paths that reach `(w, h)` without failing, modulo `1000000007`** (the remainder after dividing by that number).

Write the function `safePaths(w, h, traps)` (in Python and C: `safe_paths`) that returns the count.
