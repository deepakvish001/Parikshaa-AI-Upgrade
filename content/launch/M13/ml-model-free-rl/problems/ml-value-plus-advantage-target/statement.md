Compute one learning step of a dueling double DQN where some actions are blocked.

**Write `learning_step(now, can, act, points, flag, online_next, target_next, can_next, gamma, kappa)`.** `now`, `online_next`, `target_next` are `(B, 1 + A)`: column 0 is the board value $v$, then an advantage $a_j$ per animal. `can`, `can_next` are `(B, A)`, 1 = can move. `act`, `points`, `flag` have length `B`; `act` is never blocked.

With $L$ the animals that can move:

$$q_j = v + a_j - \frac{1}{|L|} \sum_{i \in L} a_i$$

Blocked animals are not in the mean and never chosen.

**Target.**

1. $b$ = animal in $L$ with the largest **online** score on the next board (tie: smallest number).
2. $y = r + \gamma \, q^{\text{target}}_b$.

`flag` `0`: game goes on. `1`: over, so $y = r$ (the next board may show all animals blocked). `2`: only the clock ran out; make $y$ as for `0`.

**Loss.** With $d = q^{\text{online}}_{act} - y$ on `now`, a turn costs

- $\frac{1}{2} d^2$ if $|d| \le \kappa$,
- $\kappa \, (|d| - \frac{1}{2} \kappa)$ otherwise.

The loss is the mean over the `B` turns.

**Return the loss, the `B` targets, and the gradient of the loss by `now`, `(B, 1 + A)`.** Targets are fixed numbers. Do not change the inputs.
