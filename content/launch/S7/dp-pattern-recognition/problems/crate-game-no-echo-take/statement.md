Find the smallest winning first move in a game of taking items, where you cannot copy the opponent's last take.

Two players take turns removing crates from `n` crates. On a turn a player takes `x` crates, where `x` is one of the allowed sizes.

- **You may not take the same number that the other player took just before you.** The first move has no such limit.
- A player who has no legal move loses.
- Both play as well as possible.

**Return the smallest first take that makes the first player win.** If no first take wins, the answer is `0`.

Write the function `firstTake(n, sizes)` (in Python and C: `first_take`).
