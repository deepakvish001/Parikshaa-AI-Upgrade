**Rewrite the class `Counter` so that it talks to the stock itself**, with no classes between them, and can change its stock while it works.

In the starter every call goes from `Counter` through `StockService` and `StockGateway` to the stock. These two layers mostly pass calls on. But each holds the stock for itself, so `useStock` does not reach them, and each question is asked more than once. The stock now lies in another building, and every call to it costs money.

The interface `Stock` is given: `count(item)` returns how many there are, or `-1` for an unknown item. `change(item, by)` adds `by`, which may be negative, to a known item.

- `Counter(stock)`: a counter that sells from `stock`.
- `left(item)` returns the count, and `0` for an unknown item.
- `sell(item, n)` checks in this order:
  - `limit` when `n` is more than `10`. The stock is not called at all.
  - `unknown` when the stock does not know the item.
  - `short` when fewer than `n` are there.
  - otherwise it takes `n` away and returns `sold`.
- `restock(item, n)` returns `unknown` for an unknown item, otherwise it adds `n` and returns `ok`. It has no limit.
- `useStock(stock)`: from now on all calls go to this stock.

Apart from `sell` over the limit, `left`, `sell` and `restock` call `count` exactly once. `change` is called once, and only when something is sold or added. Creating a counter and `useStock` call nothing.

Several counters may share one stock, and the program changes it too. In Python the method is `use_stock`.
