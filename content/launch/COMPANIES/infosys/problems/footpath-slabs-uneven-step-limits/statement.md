A footpath has `n` slabs in a line, walked from slab `1` to slab `n`. Slab `i` is at height `h[i]` centimetres. **Find the smallest number of bricks that makes the whole path safe.**

The path is safe when, for every two neighbouring slabs:

- the next slab is **at most `U` cm higher** than the one before it, and
- the next slab is **at most `D` cm lower** than the one before it.

You can only **raise** slabs, never lower them. Raising one slab by 1 cm costs 1 brick. Any slabs may be raised, by any whole number of centimetres.

Write the function `minBricks(n, up, down, h)` (in Python and C: `min_bricks`) that returns this number.
