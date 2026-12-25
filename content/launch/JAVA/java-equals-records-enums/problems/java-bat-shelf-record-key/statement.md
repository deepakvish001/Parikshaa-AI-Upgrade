A sports shop keeps cricket bats on a shelf. A kind of bat is told apart by its **brand and size together**.

**Write the record `BatKey(String brand, int size)` and the class `Shelf`** that counts the bats of every kind with a `HashMap<BatKey, Integer>`.

- `int add(BatKey key, int qty)` puts `qty` bats on the shelf and returns the new count of that kind.
- `boolean sell(BatKey key)` removes one bat and returns `true`. If no bat of that kind is there, it changes nothing and returns `false`.
- `int count(BatKey key)` returns the count of that kind (`0` if there is none).
- `int kinds()` returns how many kinds have **at least one** bat right now.

The program around these is written for you. It builds a new `BatKey` object for every request.
