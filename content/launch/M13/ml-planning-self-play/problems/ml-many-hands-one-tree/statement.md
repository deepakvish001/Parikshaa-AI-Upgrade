Run tree search where `K` walkers descend one shared tree per round, using virtual loss so they spread out.

**Write `read_ahead(first, kids, prior, value, rounds, hands, lost, c)`**; `hands` is `K`, `lost` is `L`. Moves of position `u` lead to `first[u]`, `first[u] + 1`, …, `kids[u]` of them; `kids[u]` = 0 means game over there. `prior[c]` is the first guess for the move to `c`. `value[u]`, from $-1$ to $1$, is how good `u` is **for the player to move at `u`**; players alternate. A position is **open** when its moves may be looked at; at first only position 0 is open, and no move has visits.

**One round.** Walkers go one after another from position 0. While the position is open, take the move with the largest

$$\frac{W}{N} + c \cdot \text{prior} \cdot \frac{\sqrt{1 + \sum N}}{1 + N}$$

$N$ = visits of the move, $W$ = sum of its results **for the player choosing here**, $\sum N$ over all moves here; $W/N$ is 0 when $N$ is 0. Within `1e-9` of the best: take the first.

Each move taken gets a **mark** till the round ends. For the chooser, one mark equals `L` extra visits, all lost ($-1$).

A walker stops at the first position that is not open. If another walker of this round already stopped there, his walk is **in vain**: no visit or result, but his marks stay until the round ends.

**Round end.** Remove all marks. Each walk not in vain gives every move on it one real visit and the last position's `value`, seen by the player who chose that move. The last position becomes open, unless the game is over there.

**Return** the real visits of each move of position 0, their mean $W / N$ (0 without visits), and the number of walks in vain.
