For every mark, count the sequences of `n` button presses that leave the hand there.

A clock has `m` marks, numbered `0` to `m-1`, and one hand that starts at mark `s`. There are `b` buttons, each of one of two kinds, with a number `d`:

- kind `0`, **turn**: a hand at mark `x` moves to `(x + d) mod m`.
- kind `1`, **mirror**: a hand at mark `x` jumps to `(d - x) mod m`.

Buttons are pressed exactly `n` times, and each time any of the `b` buttons may be chosen. Two sequences are different if they differ at some press (two listed buttons are different even if they do the same thing).

**For every mark `t` from `0` to `m-1`, return the number of sequences ending at `t`, modulo `1000000007`.**

Write the function `handCounts(m, s, n, buttons)` (in Python and C: `hand_counts`) that returns the `m` counts.
