Turn all `n` radio dishes to **the same notch**, using the least total energy.

- Each base has `M` notches around a circle, numbered `0` to `M - 1`.
- Dish `i` now points at notch `a[i]`.
- You choose the target notch; it may be any of the `M` notches.

Each dish picks its own direction:

- **forward** (from notch `j` to `j + 1`, and from `M - 1` to `0`) costs `p` units of energy per notch;
- **backward** (from `j` to `j - 1`, and from `0` to `M - 1`) costs `q` units per notch.

**Find the smallest total energy.**

Write the function `leastEnergy(n, M, p, q, a)` (in Python and C: `least_energy`) that returns it.
