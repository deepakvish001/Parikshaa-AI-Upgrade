**Write the class `TicketStock`**, the tickets of many shows and the money taken for them, so that no ticket is sold twice and every sale is paid at the right price.

The interface `PriceList` is given: `priceOf(show, left)` is the price in rupees of one ticket while `left` tickets of the show are left. The fewer are left, the dearer it is.

- `TicketStock(prices)`: starts with no tickets and no money.
- `add(show, count)`: `count` more tickets for this show, which may be new.
- `sell(show, count)`: sells `count` tickets together, or none. When fewer than `count` are left, or the show is unknown, it returns `-1` and changes nothing. Otherwise all of them cost `priceOf(show, left)`, where `left` is the number **before** this sale. The tickets leave the stock, the money is added to the takings, and the money for this sale is returned.
- `left(show)`: tickets left, `0` for an unknown show.
- `taken()`: all the money from all shows.

**All methods may be called from many threads at once.** The result must be as if the sales had happened one after the other, in some order: no two sales may use the same `left`.
