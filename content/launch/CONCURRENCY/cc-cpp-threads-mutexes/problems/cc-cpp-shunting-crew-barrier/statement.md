A crew of `k` workers works in rounds. In a round every worker adds a weight to the round's board, and then **nobody may go on until all `k` have done so**. The same barrier is used in every round.

**Write the class `CrewBarrier`.**

- `CrewBarrier(int k)` makes a barrier for `k` workers.
- `bool arrive()` blocks until `k` calls of this round have arrived, then lets all of them return. In every round exactly **one** of the `k` calls returns `true` (any one), the others `false`. A worker may call `arrive` again at once for the next round.

The worker who got `true` writes down the total on the board, and the program prints it for every round. If a worker passes too early, the line is `EARLY`; if the number of `true` answers is not one, it is `LEADERS`. If the crew is stuck for good, it prints `STUCK`.
