A farm stores animal feed in sacks. Every delivery has an item name, a **last day** and a number of sacks. Feed with the nearest last day is used first.

**Write the class `Store`** with these methods:

- `void in(String item, int day, int count)` adds sacks. Sacks of the same item with the same last day are put together.
- `int use(String item, int count)` takes up to `count` sacks, nearest last day first, and returns how many it could take.
- `int spoil(int day)` throws away all sacks, of every item, whose last day is **before** `day`, and returns how many sacks that was.
- `int stock(String item)` returns the sacks of the item still in the store (`0` for an unknown item).

A later delivery may have a last day that is already below an earlier `spoil`; it stays until the next `spoil`.
