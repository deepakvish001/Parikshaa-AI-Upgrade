In the hostel common room, `n` players sit round the carrom board, numbered `1` to `n` in seat order; player `n` sits next to player `1`. After the warm-up games each player has a score. Then the knockout begins, in **rounds**:

- A round is played only when **at least 3** players are still in the circle.
- In a round, every player whose score is **strictly lower than both** of their current neighbours (the nearest player still in the circle on the left, and on the right) leaves. All of them leave **at the same time**: everybody is judged against the neighbours they had at the start of the round.
- If nobody leaves in a round, the knockout stops.

When a player leaves, the players on either side of them become neighbours.

**For each player, print the round in which they left, or `0` if they were still in the circle at the end.** There are `t` separate circles in one input.

Write a function `knockoutRounds(n, score)` (in Python and C: `knockout_rounds`). Keep the circle as a **circular doubly linked list** (`nxt[p]` and `prv[p]` for player `p`), so a player can be removed in O(1).

> **Note:** There can be about `n` rounds. Checking every player in every round is too slow; think about which players can change their answer from one round to the next.
