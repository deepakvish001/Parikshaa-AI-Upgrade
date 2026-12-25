A toy clock has `m` marks, numbered `0` to `m-1`, and one hand that starts at mark `s`. It has `b` buttons. Each button is of one of two kinds, with a number `d`:

- kind `0`, **turn**: a hand at mark `x` moves to `(x + d) mod m`.
- kind `1`, **mirror**: a hand at mark `x` jumps to `(d - x) mod m`.

A child presses buttons exactly `n` times. Each time, any of the `b` buttons may be chosen. Two press sequences are different if they differ at some press (two listed buttons are different even if they do the same thing).

**For every mark `t` from `0` to `m-1`, count the press sequences after which the hand is at `t`, modulo `1000000007`.**

Write the function `handCounts(m, s, n, buttons)` (in Python and C: `hand_counts`) that returns the `m` counts.
