Find the smallest whole second `T` by which the pager has beeped at least `k` times.

- `n` suspects ride a circular track of length `L` metres; positions are `0` to `L - 1` in the riding direction.
- At second `0`, suspect `i` is at `x_i` and rides at a steady `v_i` metres per second, for ever.
- The pager beeps once **every time two suspects are at the same point** after second `0`, if their speeds differ: once per such pair, so three at one point with three speeds give three beeps.
- Equal speeds never beep, and nothing at second `0` counts.
- Beeps at second `T` itself count.

Write the function `kthBeep(n, L, k, x, v)` (in Python and C: `kth_beep`). **Return `T`, or `-1` if it never beeps `k` times.**
