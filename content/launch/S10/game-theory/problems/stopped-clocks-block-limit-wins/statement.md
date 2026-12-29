Count the block limits for which the second player wins a clock flipping game.

- Clocks are numbered `1, 2, 3, ...`, all running at first.
- Before the game there are `m` rounds: each picks `l` and `r` and **flips** every clock from `l` to `r` (running ↔ stopped).
- A **limit** `L` is fixed. A turn picks a block of **at most `L`** clocks in a row whose **rightmost clock is stopped**, and flips every clock of the block.
- The player with no stopped clock to pick loses. Both play as well as possible.

**Count the limits `L` from `1` to `M` for which the player who moves second wins.** The game starts from the same clocks for every `L`.

Write the function `countLimits(m, big, ranges)`, where `big` is `M` (in Python and C: `count_limits`).
