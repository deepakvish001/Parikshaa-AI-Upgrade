Count the different messages that rings of `n` places and `k` letters can carry, modulo `1000000007`.

- A ring has `n` places in a circle; each holds one of `k` letters, numbered `0` to `k-1`.
- The ring may be **turned** by any number of places.
- Every letter may also be **shifted** by the same amount `c`: letter `x` becomes `(x + c) mod k`.
- Two rings carry the **same message** if one can be made from the other by turning, shifting, or both.
- A ring is never flipped over.

Write the function `ringCount(n, k)` (in Python and C: `ring_count`). **Return the number of different messages for the given `n` and `k`.**
