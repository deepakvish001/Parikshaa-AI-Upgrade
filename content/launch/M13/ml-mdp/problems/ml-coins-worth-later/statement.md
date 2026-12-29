From one long log of rewards covering many games, compute the discounted return of every turn.

**Write `worth_now(rewards, ends, gamma)`.** `rewards` is a 1-D array of whole numbers (negative ones are fines). `ends` is a 1-D array of 0 and 1 of the same length: a 1 marks the last turn of a game, and that turn still belongs to it.

The worth of turn $i$ is

$$G_i = r_i + \gamma\, r_{i+1} + \gamma^2\, r_{i+2} + \dots$$

where $r_i$ is the coins of turn $i$, $\gamma$ is `gamma`, and the sum stops at the last turn of the game of turn $i$. Coins of the next game never count. The log may stop in the middle of a game; then count only the turns written.

**Return a 1-D float array with the worth of every turn.** Do not change the inputs.
