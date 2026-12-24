Two fishermen play while they unload a boat with `n` crates. They take turns. On a turn a player takes `x` crates, where `x` is one of the allowed sizes. One extra rule: **you may not take the same number that the other player took just before you.** The first move has no such limit.

A player who has no legal move loses. Both play as well as possible.

**Find the smallest first take that makes the first player win.** If no first take wins, the answer is `0`.

Write the function `firstTake(n, sizes)` (in Python and C: `first_take`).
