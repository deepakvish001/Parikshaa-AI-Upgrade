The village cricket scorer keeps `n` cards in a row, numbered `1` to `n`. Each card shows a whole number, which may be negative.

While at least one of the cards `1, 2, ..., n - 1` shows a negative number, he picks any one such card. Say it shows `v`. He adds `v` to each card next to it, and then makes the picked card show `-v`. Card `1` has only one neighbour, so when card `1` is picked, card `2` gets `v` added **twice**. **The last card is never picked**, even when it is negative.

It can be proved that he always stops, and that the number of picks and the final row do not depend on which cards he chooses. **Find the number of picks and the final row.**

Write the function `settleCards(n, card)` (in Python: `settle_cards`) that returns both.
