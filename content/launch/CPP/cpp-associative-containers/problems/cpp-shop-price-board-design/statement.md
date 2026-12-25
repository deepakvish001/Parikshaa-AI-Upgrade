At a village market many shops write their price for an item on one board. Two shops may ask the same price for the same item; those are two separate offers.

**Write the class `PriceBoard`** with these functions:

- `void post(const string& item, int price)` adds one offer.
- `bool withdraw(const string& item, int price)` removes **one** offer of that price and returns `true`, or returns `false` if there is none.
- `pair<int, int> range(const string& item)` returns the lowest and the highest offered price, or `{-1, -1}` with no offer.
- `int within(const string& item, int budget)` returns the highest offered price that is **at most** `budget`, or `-1` if every offer costs more or there is none.
- `int items()` returns how many items have at least one offer.

Asking or withdrawing must never add an item. The program around the class is written for you.
