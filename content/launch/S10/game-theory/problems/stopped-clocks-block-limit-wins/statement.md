A clock museum has a very long row of clocks, numbered `1, 2, 3, ...`. At first all are running. A naughty visitor does `m` rounds: in each he picks `l` and `r` and **flips** every clock from `l` to `r` (running becomes stopped, stopped becomes running).

Then two keepers play. They fix a **limit** `L`. On a turn a keeper picks a block of **at most `L`** clocks in a row whose **rightmost clock is stopped**, and flips every clock of the block. The keeper who has no stopped clock to pick loses. Both play as well as possible.

**Count the limits `L` from `1` to `M` for which the keeper who moves second wins.** The game starts again from the same clocks for every `L`.

Write the function `countLimits(m, big, ranges)`, where `big` is `M` (in Python and C: `count_limits`).
