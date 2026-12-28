A Ludo club pays coins after every turn, and takes some back as a fine. The club writes all turns of the evening in one long log, game after game.

A coin won now is worth 1. The same coin won one turn later **in the same game** is worth only `gamma`, two turns later `gamma` times `gamma`, and so on. So the worth of turn $i$ is

$$G_i = r_i + \gamma\, r_{i+1} + \gamma^2\, r_{i+2} + \dots$$

where $r_i$ is the coins of turn $i$, $\gamma$ is `gamma`, and the sum stops at the last turn of the game that turn $i$ belongs to. Coins of the next game never count.

**Write `worth_now(rewards, ends, gamma)`.** `rewards` is a 1-D array of whole numbers and `ends` a 1-D array of 0 and 1 of the same length: a 1 marks the last turn of a game, and that turn still belongs to its game. The log may stop in the middle of a game; then count only the turns that are written. Return a 1-D float array with the worth of every turn. Do not change the inputs.

The program around your function reads the cases and prints the results.
