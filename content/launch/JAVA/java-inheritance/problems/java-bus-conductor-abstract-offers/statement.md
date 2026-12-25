A shop at a bus stand sells one kind of snack packet at `price` rupees. The conductor, a regular buyer, may use **one** of three offers on an order of `qty` packets.

**Write an abstract class `Offer` and three child classes.** `Offer` keeps the price, has the constructor `Offer(int price)`, declares `String name()` and `int payable(int qty)` as abstract, and has `int saving(int qty)`: the price of all packets minus `payable(qty)`.

- `FlatOff(price, off)`, name `flat`: `off` rupees off the whole order, and the amount is never below 0.
- `FreePacket(price, n)`, name `free`: for every `n` packets paid, the next one is free, so in every full group of `n + 1` packets one is free.
- `BulkOff(price, min, pct)`, name `bulk`: if `qty` is at least `min`, `pct` percent off; pay `total * (100 - pct) / 100`, rounded down. Otherwise full price.

The program picks the offer with the smallest payable amount.
