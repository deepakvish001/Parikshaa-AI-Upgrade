In a maze game, a hero stands at point `(0, 0)` and must reach point `(w, h)`. Each step goes either 1 to the right (`x` grows by 1) or 1 up (`y` grows by 1). There are `k` traps at different points. The hero has one shield: a path may pass through **at most one** trap. A path that passes through two or more traps fails.

**Count the paths that reach `(w, h)` without failing.** Two paths are different if their steps differ somewhere. The count can be huge, so give it modulo `1000000007` (its remainder after dividing by that number).

Write the function `safePaths(w, h, traps)` (in Python and C: `safe_paths`) that returns the count.
