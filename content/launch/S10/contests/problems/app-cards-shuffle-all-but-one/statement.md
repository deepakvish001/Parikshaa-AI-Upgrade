Find the first night on which at most one of the watched cards is out of its wanted slot, under a shuffle that repeats every night.

- There are `n` slots, numbered `1` to `n`, with one card in each.
- `p` is a permutation. Every night the card in slot `i` moves to slot `p[i]`. All cards move at once.
- `k` cards are watched. On night `0` (before any shuffle) watched card `j` is in slot `start[j]`, and its wanted slot is `want[j]`. After `t` shuffles it is night `t`.

A night works when **at least `k - 1` of the watched cards are in their wanted slots**. The card out of place may be any one of them.

**Find the smallest night `t` with `0 ≤ t ≤ T` that works.** If there is none, the answer is `-1`.

Write the function `firstNight(n, k, T, p, start, want)` (in Python and C: `first_night`) that returns it. In the function the lists start at index `0`, and the slot numbers inside them are still from `1` to `n`.
