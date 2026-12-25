A food delivery app keeps `n` reward cards in a row. Card `i` has `w_i` tickets, and a card with more tickets comes out more often. After an order, only the cards `l` to `r` (one tab of the app) can be won.

The app gets a random number `d` and turns it into a ticket: `t = d % S`, where `S` is the total number of tickets in the cards `l..r`. Tickets are numbered from `0`. Card `l` owns the first `w_l` tickets, card `l+1` owns the next `w_(l+1)` tickets, and so on.

**For every order, find the card that owns ticket `t`.** If the tab has no tickets at all, the answer is `-1`.

Write the function `pickCards(weights, orders)` (in Python and C: `pick_cards`) that returns one card number for each order.
