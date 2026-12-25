The `n` dishes of a radio array stand on round bases. A base has `M` notches, numbered `0` to `M - 1` around the circle. Dish `i` now points at notch `a[i]`.

Before the night's work, all dishes must point at **the same notch**. You choose it, and it may be any of the `M` notches.

Each dish can turn either way:

- **forward** (from notch `j` to `j + 1`, and from `M - 1` to `0`), which costs `p` units of energy per notch;
- **backward** (from `j` to `j - 1`, and from `0` to `M - 1`), which costs `q` units per notch.

Each dish picks its own direction. **Find the smallest total energy.**

Write the function `leastEnergy(n, M, p, q, a)` (in Python and C: `least_energy`) that returns it.
