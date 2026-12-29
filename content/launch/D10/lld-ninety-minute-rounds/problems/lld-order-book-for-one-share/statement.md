**Write the classes `Stay`, `NowOnly`, `AllNow` and `OrderBook`**, which match the buyers and sellers of one share.

Two interfaces are given. `Terms` says how an order wants to be treated: `mayStart(wanted, available)` is asked **once, before any trade**; `restWaits()` says whether what is left after trading waits in the book. `Tape` has `trade(buyId, sellId, price, quantity)`; call it for each trade, in order. The program has a tape and terms of its own.

- `Stay()`: always starts, the rest waits. `NowOnly()`: always starts, the rest is dropped. `AllNow()`: starts only when `available` is at least `wanted`.
- `OrderBook(tape)` starts empty. Prices are whole rupees.
  - `buy(id, price, quantity, terms)` and `sell(id, price, quantity, terms)`: a new order. Returns how many shares it traded at once, or `-1` when the id was used before in this book, even by an order that was dropped.
  - `left(id)`: how many shares of the order still wait, otherwise `0`.
  - `cancel(id)`: takes a waiting order out and returns how many shares were left. `0` when it does not wait.
  - `change(id, quantity)`: a waiting order now has `quantity` shares left. False when it does not wait. Never causes a trade.
  - `bids()` and `asks()`: the waiting buyers and sellers as texts `price:quantity`, one for each price with all its shares together, best price first.

**Matching.** A buyer accepts waiting sellers at his price or lower, a seller accepts waiting buyers at his price or higher. `available` is the sum of all the shares that wait at accepted prices. An order that may not start trades nothing and is dropped. Otherwise it trades with the best price first (lowest seller, highest buyer), at the same price with the one who is ahead, until it is filled or nobody accepted is left. **The price of a trade is that of the order that was waiting.**

At one price an order that comes later stands behind. A change to a larger quantity sends the order behind all others of its price; a smaller or equal one keeps its place.

In Python the methods of `Terms` are `may_start` and `rest_waits`.
