Write an abstract class `Offer` and three child classes for offers on `qty` snack packets sold at `price` rupees each.

`Offer` keeps the price, has `Offer(int price)`, abstract `String name()` and `int payable(int qty)`, and `int saving(int qty)`: the price of all packets minus `payable(qty)`.

- `FlatOff(price, off)`, name `flat`: `off` rupees off the whole order, never below 0.
- `FreePacket(price, n)`, name `free`: for every `n` packets paid, the next is free, so one is free in every full group of `n + 1`.
- `BulkOff(price, min, pct)`, name `bulk`: if `qty` is at least `min`, pay `total * (100 - pct) / 100`, rounded down; else full price.

The program picks the offer with the smallest payable amount.
