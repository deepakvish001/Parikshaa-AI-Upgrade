**Write 2 classes, `Centre` for a village milk centre and `Office` for the dairy's office, so that every milk slip counts exactly once at both places, although the network between them loses and repeats messages and both servers crash.**

Each side has its own disk. The program makes `Centre(disk)` and `Office(disk)`, at the start and again after a crash of that side. **Only the disk survives a crash.** `__init__` may read it.

- `disk.get(name)` returns the value saved under a name, or `None`.
- `disk.save(values)` takes a dictionary from names (texts) to values, and saves all of them or, in a crash, none. Other names keep their old values. Values are numbers, texts, and lists or dictionaries (with texts as keys) of these.

**`Centre`**

- `record(slip, farmer, litres)`: count a new slip. The clerk may enter a slip again, with the same data, even much later: then nothing changes.
- `waiting()` returns the slips without a receipt as `[slip, farmer, litres]`, in the order they were recorded.
- `receipt(slip)`: the office has this slip. It may come more than once.
- `total(farmer)`: the litres of all recorded slips of the farmer, or 0.

**`Office`**

- `receive(slip, farmer, litres)`: count the slip, unless it was counted before. When this call returns, a receipt goes back.
- `total(farmer)`: the litres counted for the farmer, or 0.

**Crashes** come only in `record`, `receipt` and `receive`: just before or just after the call's first `save`, or at the end of the call if it saves nothing. Nothing after that point runs, and no receipt goes back. Do not catch them. If `record` crashes, the clerk enters the slip again at once.

**In Java, C++ and JavaScript.**

- `__init__` is the constructor. For `None`, `disk.get` returns `null` in Java and JavaScript and `nullopt` in C++.
- Java: `disk.save` takes a `Map` with `String` keys, and a value comes back in the type you saved it with: `Integer n = disk.get("a")`. The disk also saves a `Slip`, and a `List` or a `Map` of what it can save.
- C++: `disk.save({{"a", 1}, {"b", names}})`, and `disk.get<int>("a")` returns an `optional<int>`. `Value` lists all the types that the disk can save.
- Java and C++: `waiting()` returns a list of `Slip`, with `slip`, `farmer` and `litres`. JavaScript: each slip in it is an array, and `disk.save` takes a plain object.
- C++: keep `Disk& disk` as a reference, as the constructor gets it. A copy would be another object.
