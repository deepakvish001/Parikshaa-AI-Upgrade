For every game played on a subtree, find who wins.

- `n` camps form a tree. Camp `1` is the head office; every other camp `i` has a parent `p_i`, the next camp towards it. Camp `i` holds `a_i` sacks of rice.
- A game **on camp `v`** uses only `v` and the camps behind it (their way to the head office passes through `v`). Camp `v` is the store.
- Asha and Bhola move in turn, Asha first. A move picks a taking-part camp `u` other than `v` with at least one sack, takes **any positive number** of its sacks, and carries them exactly `k` camps towards `v`. If `v` is nearer than `k` camps, they are left at `v`.
- Sacks at `v` never move again. A player who cannot move **loses**.

There are `q` events:

- `1 u x`: camp `u` now has `x` sacks.
- `2 v`: a game is played on camp `v` with the present sacks. No sack really moves.

**For every game, find who wins if both play as well as possible.**

Write the function `sackGame(n, parent, sacks, k, events)` (in Python and C: `sack_game`) that returns one string with `A` for Asha or `B` for Bhola for every game, in order.
