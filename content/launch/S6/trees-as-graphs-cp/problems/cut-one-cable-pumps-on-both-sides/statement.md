An underground network has `n` joints and `n - 1` cables, numbered `1` to `n - 1` in input order. Joint `i` draws `load[i]` units, and `pump[i]` is `1` if a pump room stands there, else `0`.

Exactly one cable will be removed to make two separate networks. The cut is **allowed only if each of the two networks has at least one pump room**. Among the allowed cuts, **make the difference between the total loads of the two networks as small as possible**.

**Find the cable to cut and that difference.** If several cables give the same smallest difference, take the smallest cable number. If no cut is allowed, the answer is `-1`.

Write the function `bestCut(n, load, pump, u, v)` (in Python and C: `best_cut`) that returns the cable number and the difference.
