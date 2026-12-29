Count the seconds from `1` to `T` at which exactly `k` cameras flash, and find the first such second.

- There are `n` cameras. Camera `i` flashes at seconds `a_i, 2·a_i, 3·a_i, ...` and at no other time.
- Two cameras can have the same `a_i`, and each flashes on its own.
- The night has seconds `1` to `T`.

Write the function `flashSeconds(n, T, k, a)` (in Python and C: `flash_seconds`). **Return the count and the first second.**
