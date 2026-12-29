Find the tower whose failure makes the most subscribers lose service.

- `n` towers are joined by `m` two-way radio links. Some are **fibre towers**, wired to the main exchange.
- A tower has service if it is a working fibre tower, or can reach a working fibre tower through radio links and working towers. Now the whole network is connected and there is at least one fibre tower.
- Tower `i` serves `s_i` subscribers.
- When one tower fails, it and all its links are gone. Those who lose service are the subscribers of the failed tower and of every other tower that no longer has service.

Exactly one tower will fail. **Return the tower and the number of subscribers who lose service, for the largest such number.** On a tie, take the smallest tower number.

Write the function `worstTower(n, s, fibre, links)` (in Python and C: `worst_tower`).
