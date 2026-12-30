**Write a class `RateStore` that keeps the latest rate of each crop of a mandi, in a small table in memory and in sorted files on a disk.**

The program makes one `RateStore(limit, disk)`. A file on the disk is called a run. It is written once and never changed.

- `put(crop, rate)`: set the crop's rate in the memory table. A crop that is already in the table gets the new rate and takes no more room. When the table then holds `limit` different crops, write it to the disk as a new run at once, and empty the table.
- `get(crop)`: return the latest rate, or `None` if the crop was never put.

**The disk.** `disk.write(pairs)` stores a list of `(crop, rate)`, sorted by crop from a to z. The first run gets number `0`, the next `1`, and so on. `disk.look(run, crop)` returns the crop's rate in that run, or `None`.

**A look is slow, and the program counts it.** So `get` works like this:

- If the crop is in the memory table, answer without a look.
- Otherwise go through the runs from the newest to the oldest, and stop at the first one that has the crop.
- Skip a run, without a look, when the crop comes before its first crop or after its last one in the alphabet. Keep these two names of each run in memory when you write it.

Rates that are on the disk must not be kept in memory.

**In Java, C++ and JavaScript.**

- A pair `(crop, rate)` is a `Rate` in Java and C++ (`new Rate(crop, rate)`, `Rate{crop, rate}`) and an object `{ crop, rate }` in JavaScript. `disk.write` takes a `List<Rate>` in Java, a `vector<Rate>` in C++ and an array of these objects in JavaScript.
- For `None`, `get` and `disk.look` return `null` in Java (type `Integer`) and JavaScript, and `nullopt` in C++ (type `optional<int>`).
- C++: keep `Disk& disk` as a reference, as the constructor gets it. A copy would be another object.
