Write the class `GiftBill` as a child of `Bill`, a bill with a wrapping charge.

`Bill` is written: it keeps price and quantity to itself, and `total()` gives one piece free for every full 10 pieces.

- `GiftBill(int price, int qty, int wrap)` builds the bill part with `price` and `qty`.
- `total()` is the normal total plus `wrap`, added once for the whole bill.
- `summary()` is the normal summary followed by ` gift`.

The program prints each summary and total, then the sum of the day.
