Desert forts stand in one long line. Each fort has a siege store with some sacks. The line is given in `m` **blocks** from left to right: block `i` stands for `count[i]` forts in a row with `sacks[i]` sacks each. Let `F` be the number of all forts.

Two captains, `A` and `B`, must give up forts until one is left. In one turn a captain gives up **the leftmost or the rightmost** fort of the forts that are left. Both always see everything.

Who has the turn is fixed before the game. It is given in `k` **orders**, one after another: order `j` is a letter `A` or `B` and a number `turns[j]`, and this captain then has that many turns in a row. All turns together are exactly `F − 1`.

Captain `A` wants the last fort to have **as many sacks as possible**. Captain `B` wants it to have **as few as possible**. Both play as well as they can.

**Find the number of sacks in the last fort.**

Write the function `lastStore(blocks, orders)` (in Python and C: `last_store`) that returns this number.
