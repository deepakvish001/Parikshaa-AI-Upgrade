A shop bills one item line at a time. The class `Bill` is already written: it keeps the price and quantity to itself, and `total()` gives one piece free for every full 10 pieces. A gift bill is the same bill with a wrapping charge.

**Write the class `GiftBill` as a child of `Bill`.**

- `GiftBill(int price, int qty, int wrap)` builds the bill part with `price` and `qty`.
- `total()` is the normal total plus `wrap`, added once for the whole bill.
- `summary()` is the normal summary followed by ` gift`.

The program around the class reads the bills and prints each summary and total, then the sum of the day.
