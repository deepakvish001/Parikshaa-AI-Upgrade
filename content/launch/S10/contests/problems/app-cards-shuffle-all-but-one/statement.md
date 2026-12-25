The home screen of a startup's app has `n` slots, numbered `1` to `n`, with one card in each. Every night the app shuffles the cards by the same rule: the card in slot `i` moves to slot `p[i]`. All cards move at once, and `p` is a permutation.

The team watches `k` cards for a launch. On night `0` (before any shuffle) watched card `j` is in slot `start[j]`, and the team wants it in slot `want[j]`. After `t` shuffles we are on night `t`.

The launch can happen on a night when **at least `k - 1` of the watched cards are in their wanted slots**. The card that is out of place may be any one of them.

**Find the smallest night `t` with `0 ≤ t ≤ T` on which the launch can happen.** If there is none, the answer is `-1`.

Write the function `firstNight(n, k, T, p, start, want)` (in Python and C: `first_night`) that returns it. In the function the lists start at index `0`, and the slot numbers inside them are still from `1` to `n`.
