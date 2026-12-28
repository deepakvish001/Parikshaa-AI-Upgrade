In our board game **Jungle Lane** a player has `A` animals and moves one of them in each turn; some may be blocked. A network looks at the board and gives `1 + A` numbers: the value $v$ of the board, and for each animal an advantage $a_j$, how much better than usual it is to move this one.

**From the two parts to scores.** Let $L$ be the set of animals that can move and $|L|$ their number. The score of moving animal $j$ is

$$q_j = v + a_j - \frac{1}{|L|} \sum_{i \in L} a_i$$

Blocked animals have no part in the mean and are never chosen.

There are two networks: the **online** one, which learns, and the **target** one, an older copy that changes slowly. A batch has `B` remembered turns. For each we have the online output for the board `now`, the animal `act` that was moved (never a blocked one), the points $r$, a flag, and the outputs of both networks for the **next** board.

**The target.**

1. The online network chooses on the next board: $b$ is the animal in $L$ with the largest online score there. If equal, the smallest number.
2. The target network gives the value of that choice: $y = r + \gamma \, q^{\text{target}}_b$.

The flag says how the turn ended. `0`: the game goes on. `1`: the game is over, so $y = r$; the next board has no meaning and may show every animal as blocked. `2`: only the clock ran out and the record stops here; the board still had a future, so $y$ is made as for `0`.

**The loss.** With $d = q^{\text{online}}_{act} - y$ on the board `now`, one turn costs

- $\frac{1}{2} d^2$ if $|d| \le \kappa$,
- $\kappa \, (|d| - \frac{1}{2} \kappa)$ otherwise.

The loss is the mean over the `B` turns.

**Write `learning_step(now, can, act, points, flag, online_next, target_next, can_next, gamma, kappa)`.** `now`, `online_next` and `target_next` have shape `(B, 1 + A)` with $v$ in column 0; `can` and `can_next` have shape `(B, A)`, 1 for an animal that can move and 0 for a blocked one; `act`, `points` and `flag` have length `B`. Return the loss, the array of the `B` targets, and the gradient of the loss with respect to `now`, of shape `(B, 1 + A)`. The targets count as fixed numbers. Do not change the inputs.
