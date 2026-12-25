A sign maker has a neon signboard with `n` letters in a row. Every letter sits on a wheel: turning it once changes `a` to `b`, `b` to `c`, and so on, and `z` goes back to `a`. Two kinds of events happen.

- `1 l r k`: every letter from position `l` to position `r` is turned `k` times.
- `2 a b len`: compare the block of `len` letters starting at `a` with the block of `len` letters starting at `b`.

**For every event of the second kind, print `2` if the two blocks read exactly the same, `1` if they differ but turning the whole second block some fixed number of times makes it read like the first, and `0` otherwise.**

Write the function `signAnswers(n, sign, events)` (in Python and C: `sign_answers`) that returns these numbers in order.
