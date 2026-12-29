For each day, find the smallest winning first move in a bell striking game.

- The bell must be struck exactly `n` more times. Two players take turns.
- A turn strikes between `1` and `k` times, not more than remain.
- **Nobody may strike exactly `m` times in one turn.**
- The player who cannot strike loses. Both play as well as possible.

The same `k` and `m` are used on `q` days, with a different `n` each day.

**For each day, find the smallest number of strikes with which the first player can start and be sure of winning, or `0` if there is none.**

Write the function `smallestStrike(k, m, n)` (in Python and C: `smallest_strike`) for one day.
