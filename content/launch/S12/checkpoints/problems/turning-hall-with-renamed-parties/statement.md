**After each change, find the smallest good `d` and its `t` for a round hall of `n` seats.**

- Seats are numbered `1` to `n` clockwise, so seat `1` comes after seat `n`.
- Each seat belongs to a party, and parties are numbered `0` to `c - 1`.
- A **turn by `d`** (`1 ≤ d ≤ n`) is **good** if there is one number `t` such that, for every seat, the party of the seat `d` places clockwise equals (party of this seat + `t`) mod `c`. The same `t` must work for all seats.
- The turn by `n` is always good, with `t = 0`.
- There are `q` changes, and they stay. A change `l r v` adds `v` (mod `c`) to the party of every seat on the clockwise way from `l` to `r`, both included. If `l > r`, this way passes from seat `n` to seat `1`.

Write the function `hallTurns(c, seats, changes)` (in Python and C: `hall_turns`) that returns one pair `d, t` for every change.
