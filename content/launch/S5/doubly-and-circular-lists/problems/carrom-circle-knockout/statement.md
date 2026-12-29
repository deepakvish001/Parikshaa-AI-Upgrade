In rounds, remove every player scoring lower than both neighbours, and report when each one left.

`n` players sit in a circle, numbered `1` to `n`; `n` is next to `1`.

- A round is played only with **at least 3** players left.
- Every player **strictly lower than both** current neighbours leaves, all **at the same time**, judged by neighbours at the start of the round.
- If nobody leaves, it stops.

The players around a removed one become neighbours.

**For each player, print the round they left in, or `0` if still there at the end.** There are `t` circles.

Write `knockoutRounds(n, score)` (in Python and C: `knockout_rounds`). Use a **circular doubly linked list** (`nxt[p]`, `prv[p]`) for O(1) removal.

> **Note:** There can be about `n` rounds, so checking everyone each round is too slow; think about which players can change from one round to the next.
