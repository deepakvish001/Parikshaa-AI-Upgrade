A costume room has a round rack with `n` hooks, numbered `1` to `n`. After hook `n` comes hook `1` again. Every hook will get the same number `c` of costumes.

There are `k` actors. Actor `i` can use a costume only from the hooks `l_i, l_i + 1, ..., r_i`, going forward round the rack. If `l_i > r_i`, this stretch passes from hook `n` to hook `1`. Each actor needs one costume of his own.

**Find the smallest `c` for which all actors can be dressed.**

Write the function `fewestPerHook(n, arcs)` (in Python and C: `fewest_per_hook`) that returns `c`.
