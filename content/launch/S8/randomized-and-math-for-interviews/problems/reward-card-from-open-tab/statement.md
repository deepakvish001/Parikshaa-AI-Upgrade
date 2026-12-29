**For every order, find the card that owns ticket `t`, using only the cards `l` to `r`.** If those cards have no tickets at all, the answer is `-1`.

- There are `n` cards in a row. Card `i` has `w_i` tickets.
- An order gives a number `d`, and `t = d % S`, where `S` is the total number of tickets in the cards `l..r`.
- Tickets are numbered from `0`. Card `l` owns the first `w_l` tickets, card `l+1` owns the next `w_(l+1)` tickets, and so on.

Write the function `pickCards(weights, orders)` (in Python and C: `pick_cards`) that returns one card number for each order.
