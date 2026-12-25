A forest has `n` ranger camps joined as a tree. Camp `1` is the head office, and every other camp `i` has one parent camp `p_i`, the next camp on its way to the head office. Camp `i` holds `a_i` sacks of rice.

Rangers Asha and Bhola play a game **on a camp `v`**. Only `v` and the camps behind it take part, that is the camps whose way to the head office passes through `v`. Camp `v` is the store of the game.

They move in turn, Asha first. In one move a player picks a taking-part camp `u` other than `v` that has at least one sack, takes **any positive number** of its sacks, and carries them exactly `k` camps towards `v`. If `v` is nearer than `k` camps, the sacks are left at `v`. Sacks at `v` never move again. A player who cannot move **loses**.

You get `q` events:

- `1 u x`: camp `u` now has `x` sacks.
- `2 v`: a game is played on camp `v` with the present sacks. The game only happens on paper, so no sack really moves.

**For every game, find who wins if both play as well as possible.**

Write the function `sackGame(n, parent, sacks, k, events)` (in Python and C: `sack_game`) that returns one string with `A` for Asha or `B` for Bhola for every game, in order.
