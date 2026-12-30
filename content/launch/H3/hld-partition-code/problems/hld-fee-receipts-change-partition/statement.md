**Write a class `Partitions` that spreads a hostel's fee receipts over database partitions, and reports which receipts move when the number of partitions changes.**

The number of a receipt's partition is `code(key) % count`, where `count` is the present number of partitions. Partitions are numbered from 0.

The program already has the function `code(key)`; call it, and never Python's `hash()`. It starts with `h = 0`, and for each character `c` of the key, from left to right, it sets `h = (h + ord(c)) ** 3 % 9941`. The last `h` is the code.

The program makes one `Partitions(count)`, with no receipts, and calls three methods.

- `put(key)` stores the receipt and returns the number of its partition. A key that is already stored stays as it is: it is not stored a second time and keeps its place in the order. Its partition number is returned again.
- `resize(count)` changes the number of partitions to `count`, which may be larger, smaller or the same. Every stored receipt goes to its partition under the new count. Return a list of tuples `(key, old, new)`, only for receipts whose partition number has changed, in the order in which the receipts were first put.
- `loads()` returns a list of `count` numbers: how many receipts are in partition 0, partition 1 and so on. An empty partition gives 0.

**In Java, C++ and JavaScript.**

- Java and C++: `resize` returns a list of `Move`, where `key`, `from` and `to` stand for the tuple `(key, old, new)`. `loads` returns an `int[]` (Java) or a `vector<int>` (C++).
- JavaScript: `resize` returns an array of arrays `[key, old, new]`, and `loads` an array of numbers.
- `ord(c)` is the code of a character: the `char` itself as a number in Java and C++, `c.charCodeAt(0)` in JavaScript.
