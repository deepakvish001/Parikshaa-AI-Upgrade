**For every tower `v` from 2 to `n`, find the largest power among its stretches.**

- Tower `1` is the main station. Every other tower `i` is linked to an earlier tower `p[i]`, and that link has a number `m[i]`.
- A **stretch** of tower `v` starts at `v` and goes up towards tower `1`. It has at least `1` and at most `L` links.
- Its **power** is the XOR of the numbers of its links, as a signal changes by `signal = signal XOR m[i]`.

Write `bestStretch(n, L, parent, mask)` (in Python and C: `best_stretch`) that returns these values.
