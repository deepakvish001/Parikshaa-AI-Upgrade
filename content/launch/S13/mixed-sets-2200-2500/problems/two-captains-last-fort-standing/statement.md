**Find the number of sacks in the last fort when two captains play as well as they can.** `F` forts stand in a line, given as `m` **blocks** from left to right: block `i` is `count[i]` forts in a row with `sacks[i]` sacks each.

Captains `A` and `B` give up forts until one is left. A turn removes **the leftmost or the rightmost** remaining fort. Both see everything.

The turns are fixed in advance by `k` **orders**: order `j` is a letter `A` or `B` and a number `turns[j]`, and that captain has that many turns in a row. All turns together are exactly `F − 1`.

`A` wants the last fort to have **as many sacks as possible**, `B` **as few as possible**.

Write `lastStore(blocks, orders)` (in Python and C: `last_store`) that returns this number.
