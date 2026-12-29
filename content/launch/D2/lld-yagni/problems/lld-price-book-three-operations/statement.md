**Make the class `PriceBook` smaller**, so that the disk gets one line for each real change and no other line.

The class in the starter works. It can also import lines, sync with another book and call plug-in hooks. Nobody has ever called those three. But because of them every change writes a second line, `queue ...`, and the disk fills up. The program needs only three operations.

The interface `Disk` is given. It has one method, `write(line)`.

- `PriceBook(disk)` starts empty and writes only on its own `disk`. The program has two books open at the same time, each with its own disk.
- `set(name, price)` stores the price of `name`. When the price is new or different, it writes the line `set name price`. When `name` already has exactly this price, nothing is written.
- `get(name)` returns the price, or `-1` when `name` is not in the book. It writes nothing.
- `remove(name)` takes `name` out, writes the line `remove name` and returns true. When `name` is not in the book, it writes nothing and returns false.

A name that was removed can be set again, like a new one.

You may delete everything that these rules do not need.
