`n` players, numbered `1` to `n`, must stand in one queue for the only practice net at Gurdeep's cricket club. Some players belong to one of `m` squads, numbered `1` to `m`. Squad `0` means the player has no squad.

The queue must follow two conditions:

1. All players of the same squad stand **next to each other**, as one block. A player with no squad may stand anywhere outside these blocks.
2. Every rule `a b` is kept: player `a` stands **somewhere before** player `b`. The two may be from the same squad or from different ones.

**Give any queue that meets both conditions, or report that none exists.**

Write the function `orderPlayers(n, m, squad, rules)` (in Python and C: `order_players`). `squad` lists the squad of players `1..n`, and each rule is a pair `(a, b)`. It returns the queue, or an empty result when there is none. In C it fills `order` and returns `1`, or returns `0`.
