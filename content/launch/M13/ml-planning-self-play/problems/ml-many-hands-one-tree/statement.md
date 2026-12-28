A school team plays our board game **Pagdandi** by letter. `K` friends read ahead together in **one** notebook, a tree of positions. Position `0` is on the board now. The two players take turns, so the player to move changes with every move. Judging a new position is the slow part: the teacher does it, and she looks at up to `K` positions **at once**. So the friends must bring her different ones.

The moves of position `u` lead to the positions `first[u]`, `first[u] + 1`, … , `kids[u]` of them. If `kids[u]` is 0, the game is over there. `prior[c]` is the first guess for the move that leads to `c`. `value[u]`, from $-1$ to $1$, is what the teacher will say about `u`: how good it is **for the player to move at `u`**. A gain for one player is the same loss for the other.

A position is *open* when its moves may be looked at. At the start only position 0 is open, and no move has a visit.

**One round.** The friends go one after another, before the teacher has said anything. Each starts at position 0 and, as long as the position is open, takes the move with the largest score

$$\frac{W}{N} + c \cdot \text{prior} \cdot \frac{\sqrt{1 + \sum N}}{1 + N}$$

where $N$ is the number of visits of this move, $W$ the sum of the results that they brought **to the player who chooses here**, and $\sum N$ goes over all moves of this position. $W / N$ is 0 when $N$ is 0. Scores within `1e-9` of the best are equal, and the first of them is taken.

To send the next friend elsewhere, a friend puts a **mark** on every move he takes. All marks stay until the round ends. For whoever chooses at a position, one mark on a move looks exactly like `L` more visits of that move, **all of them lost** (result $-1$ for the one who chooses).

A friend stops at the first position that is not open. If another friend of this round already stopped there, his walk was **in vain**: it brings no visit and no result, but his marks stay until the round ends too.

**The end of the round.** All marks are rubbed out. Then each walk that was not in vain brings home the teacher's value of its last position: every move on the way gets one real visit and a real result, seen by the player who chose that move. The last position becomes open, unless the game is over there.

**Write `read_ahead(first, kids, prior, value, rounds, hands, lost, c)`**; `hands` is `K` and `lost` is `L`. After all rounds return three things: the real visits of each move of position 0, their mean results $W / N$ (0 without a visit), and the number of walks in vain.
