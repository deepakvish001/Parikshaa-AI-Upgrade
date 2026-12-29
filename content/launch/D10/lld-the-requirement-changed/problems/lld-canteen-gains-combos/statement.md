**Extend the working `Canteen` so that it can sell plates in deals**, and write the first deal, `Combo`. The code in your editor already does everything below except the deals.

What works today and must stay:

- `setPrice(item, price)` puts an item on the menu or changes its price.
- `add(order, item, count)` puts plates on an order. The first plates open the order. `false` when the item is not on the menu or the order is closed.
- `remove(order, item, count)`: `false` when the order is unknown or closed, or has fewer plates of it. An item with no plates left leaves the order; added again, it comes last.
- `receipt(order)` returns lines `name:count:amount`, one per item, in the order they were put on. `total(order)` is the sum of the amounts. An unknown order gives an empty list and `0`.
- An open order uses today's prices. `close(order)` fixes receipt and total for ever; `false` when the order is unknown or already closed.

What is new:

- The interface `Deal` is given. `needs()` is a map from item to the plates one use takes. `cost(separate)` is the price of one use, when its plates alone cost `separate`.
- `Combo(name, needs, price)` always costs `price`. The caller may change its map `needs` later; the combo must not change with it.
- `addDeal(deal)` adds a deal for all open and later orders.
- Deals are tried in the order they were added. Each is used as many times as the plates still left allow, and those plates are gone for later deals. A deal is skipped when `cost(separate)` is not less than `separate`.
- The receipt shows first the used deals as `name:times:amount`, in the order they were added, then the plates left over.

The program has a deal of its own, `PercentDeal`, and adds it like any other.

In Python the methods are `set_price` and `add_deal`.
