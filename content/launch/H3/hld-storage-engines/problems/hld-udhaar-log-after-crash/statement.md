**Write a class `UdhaarBook` that keeps what customers owe a kirana shop, and gets it back from the disk after a power cut.**

The program makes `UdhaarBook(disk)` at the start, with an empty disk, and again after every power cut. The new object knows only what is on the disk.

- `add(bill, name, amount)`: a line of an open bill. `amount` may be negative (a payment).
- `done(bill)`: the bill is complete; from now on its lines count.
- `owes(name)`: return the sum of the amounts of this name in all complete bills, `0` if there are none.

**On disk.** Each `add` and each `done` writes one record at once. Its text is `add <bill> <name> <amount>` or `done <bill>`, and the record is `<length>:<text>`, where `length` is the number of characters in the text: `7:done 13`.

The disk has `disk.append(record)`, `disk.read()` (the list of all records, oldest first) and `disk.cut(count)` (keep only the first `count` records).

**After a power cut.** Only the last record can be torn: its end is missing. A record is whole if it has a `:` and exactly `length` characters after it. When you start, cut a torn record off the disk and leave all other records there.

A bill without a whole `done` record never counts. Its records stay on the disk, and its number is not used again.

**In Java, C++ and JavaScript.**

- A record is a string. `disk.read()` returns a `List<String>` in Java, a `vector<string>` in C++ and an array in JavaScript. It is a copy, so only `disk.append` and `disk.cut` change the disk.
- `bill`, `amount` and the answer of `owes` are numbers, `int` in Java and C++.
- C++: keep `Disk& disk` as a reference, as the constructor gets it. A copy would be another object.
