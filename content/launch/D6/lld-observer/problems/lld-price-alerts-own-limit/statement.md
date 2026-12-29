**Write the classes `PriceBoard` and `LimitAlert`**, so that a buyer gets a message when a price comes down to the buyer's own limit.

Two interfaces are given. `PriceWatcher` has `priceChanged(item, price)`: the board calls it with the new price. `Outbox` has `send(name, item, price)`: it sends one message.

- `PriceBoard()` knows no prices at the start.
  - `watch(item, watcher)` returns `true`, or `false` if this watcher already watches this item. It does not tell the watcher the present price.
  - `unwatch(item, watcher)` returns `true`, or `false` if it does not watch this item.
  - `setPrice(item, price)`: if this is the price already, it tells nobody and returns `false`. Otherwise it tells every watcher of this item, in the order of watching, and returns `true`. The first price of an item is a change too.
- `LimitAlert(name, limit, outbox)` is a watcher. When it is told a price **at or under** `limit`, it sends one message to `outbox`. It then stays quiet for this item until it is told a price above `limit`; after that the next low price is a message again. One alert may watch many items, each on its own.

The alert goes only by the prices it was told, also when it stopped watching for a while. Whoever watches an item again stands at the end.

The program has a watcher of its own, `Echo`. It wants every price and has no limit.

In Python the methods are `price_changed` and `set_price`.
