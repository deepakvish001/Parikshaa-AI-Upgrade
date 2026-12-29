Write the class `Store` for sacks of animal feed. Every delivery has an item name, a **last day** and a number of sacks. Feed with the nearest last day is used first.

- `void in(String item, int day, int count)`: add sacks. Sacks of the same item with the same last day are put together.
- `int use(String item, int count)`: take up to `count` sacks, nearest last day first, and return how many you could take.
- `int spoil(int day)`: throw away all sacks, of every item, whose last day is **before** `day`, and return how many sacks that was.
- `int stock(String item)`: sacks of the item still in the store (`0` for an unknown item).

A later delivery may have a last day already below an earlier `spoil`; it stays until the next `spoil`.
