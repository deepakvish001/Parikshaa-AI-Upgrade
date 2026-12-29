A wheel has `m` hooks, numbered `0` to `m-1` clockwise, and there are `n` dyers. **Count the hooks that get at least one cloth from at least one dyer.**

- Dyer `i` starts at hook `0` and hangs a cloth there.
- Then she moves `s_i` hooks clockwise and hangs a cloth, and repeats this for ever.
- Several cloths may hang on one hook.

Write the function `usedHooks(m, steps)` (in Python and C: `used_hooks`) that returns the count.
