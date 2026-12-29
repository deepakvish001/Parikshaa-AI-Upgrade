Write the record `BatKey(String brand, int size)` and the class `Shelf`, which counts bats of every kind with a `HashMap<BatKey, Integer>`. A kind is told apart by **brand and size together**.

- `int add(BatKey key, int qty)`: put `qty` bats on the shelf and return the new count of that kind.
- `boolean sell(BatKey key)`: remove one bat and return `true`. If none is there, change nothing and return `false`.
- `int count(BatKey key)`: the count of that kind (`0` if none).
- `int kinds()`: how many kinds have **at least one** bat right now.

The program is written. It builds a new `BatKey` object for every request.
