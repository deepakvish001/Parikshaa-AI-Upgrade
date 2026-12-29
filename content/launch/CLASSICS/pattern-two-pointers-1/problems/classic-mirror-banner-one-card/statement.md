Find which letter to remove, if any, to make the string `s` a palindrome, reading the same both ways. You may take away **at most one** letter card, and the others close the gap in the same order.

**Find which card to take away.** Cards are numbered from `1` on the left.

- If `s` already reads the same both ways, the answer is `0`.
- Else, if taking away one card makes it read the same both ways, the answer is the number of that card. If several cards work, any one of them is accepted.
- Else, the answer is `-1`.

Write the function `cardToRemove(s)` (in Python and C: `card_to_remove`).
