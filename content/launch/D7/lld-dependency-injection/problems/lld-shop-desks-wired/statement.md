**Write the classes `OrderDesk` and `RefundDesk` and the function `wireShop`**, so that each desk works only with the parts it is handed.

These parts are given:

- `Catalog` has `priceOf(item)`: the price in rupees now, or `0` when the item is not sold.
- `Messenger` has `send(customer, text)`.
- `Ledger()` starts at `0`; `add(amount)` changes it, `total()` returns it.
- `Shop(orders, refunds, ledger)` only holds the three objects.

You write:

- `OrderDesk(catalog, ledger, messenger)` with `order(customer, item, count)`. The cost is the price now times `count`. Add the cost to the ledger, send the customer `paid <cost>`, and return the cost. When the item is not sold, return `-1`, add nothing and send nothing.
- `RefundDesk(ledger, messenger)` with `refund(customer, amount)`. When `amount` is at most the ledger's total, add `-amount`, send `back <amount>` and return true. Otherwise return false, change nothing and send nothing.
- `wireShop(catalog, messenger)` makes one new `Ledger` and returns a `Shop`. Both desks and the shop hold **that same ledger**. Every call makes a separate shop.

The program wires two shops, `north` and `south`, and uses them in turn. It also makes an `OrderDesk` by itself, with test parts of its own.

In Python the names are `price_of` and `wire_shop`. In Java `wireShop` is a static method of the class `Wiring`.
