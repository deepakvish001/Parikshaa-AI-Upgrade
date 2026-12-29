There are `n` cards in a row, numbered `1` to `n`, each showing a whole number that may be negative.

While one of the cards `1, 2, ..., n - 1` shows a negative number, pick any one such card, say showing `v`. Add `v` to each card next to it, then make the picked card show `-v`. Card `1` has only one neighbour, so when it is picked, card `2` gets `v` added **twice**. **The last card is never picked**, even when negative.

The process always stops, and the number of picks and the final row do not depend on the choices. **Find the number of picks and the final row.**

Write the function `settleCards(n, card)` (in Python: `settle_cards`) that returns both.
