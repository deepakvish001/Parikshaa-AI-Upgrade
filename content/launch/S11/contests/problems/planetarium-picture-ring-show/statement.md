`n` pictures sit on places `1` to `n`, which form a circle. At the start, picture `i` is on place `i`. There are `q` commands:

- `1 k 0`: every picture moves `k` places forward. A picture on place `p` goes to `p + 1`, and from place `n` to place `1`; this happens `k` times.
- `2 0 0`: the circle is mirrored: the picture on place `p` goes to place `n + 1 - p`, for all `p` at once.
- `3 a b`: the pictures on places `a` and `b` change places.
- `4 p 0`: which picture is on place `p` now?
- `5 x 0`: on which place is picture `x` now?

**Answer every question, in order.**

Write the function `runShow(n, ops)` (in Python and C: `run_show`) that returns the answers.
