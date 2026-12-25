For the annual day, Meera hangs letter cards in a row. The row is the string `s`. The teacher wants a row that reads the same from left to right and from right to left. Meera may take away **at most one** card, and the other cards close the gap without changing order.

**Find which card to take away.** Cards are numbered from `1` on the left.

- If `s` already reads the same both ways, the answer is `0`.
- Else, if taking away one card makes it read the same both ways, the answer is the number of that card. If several cards work, any one of them is accepted.
- Else, the answer is `-1`.

Write the function `cardToRemove(s)` (in Python and C: `card_to_remove`).
