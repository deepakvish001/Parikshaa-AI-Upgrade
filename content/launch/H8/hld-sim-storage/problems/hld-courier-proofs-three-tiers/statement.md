**Decide for a courier company how many days its delivery photos stay in hot storage and how many days after that in warm storage.** Write `plan(need)`. It returns `{"hot_days": h, "warm_days": w}`, or `None` when no design holds every need. After that they stay in cold storage until they are deleted.

`need` is a dict. Every day brings `gb_day` GB of new photos. Photos of the same day have the same **age**: `0` on their first day, then `1`, and so on. The last age is `keep_days - 1`; then they are deleted. The simulator looks at one normal day, when photos of every age are there:

- **Tier.** Age `a` is in hot when `a < h`, in warm when `h <= a < h + w`, else in cold. Ages from `keep_days` on do not exist, whatever `h` and `w` are.
- **Reads.** `reads` has rows `[age, count]`, ages rising from `0`. For age `a`, take the last row whose `age` is at most `a`: all photos of that age together are read `count` times a day.
- **Lists of three.** `read_ms`, `price` and `fee` each have three numbers, for hot, warm and cold.
- **Storage a month.** `price` is in paise for 1 GB a month. A tier costs `gb_day * days * price`, where `days` is the number of ages in it. **Warm has a smallest bill:** when any age is in warm, its `days` count as at least `warm_min`.
- **Reads a month.** Each read costs the `fee` of its tier in paise. A month has 30 such days.

A design holds when all four are true:

- `room`: hot holds at most `hot_room` GB; each age in it takes `gb_day` GB;
- `hot_reads`: at least `hot_percent` percent of all reads are answered by hot;
- `read_time`: the mean `read_ms` over all reads is at most `limit_ms`;
- `cost`: storage and reads of a month together are at most `budget` paise.

Ranges: `hot_days` and `warm_days` 0 to 180, whole numbers. Nothing is rounded. **Any design that holds is right.** The program below your function has the simulator; you may call `simulate(need, design)` and `report(need, design)`.

**In Java, C++ and JavaScript.**

- Java and C++: `need` is an object with the same names, such as `need.gb_day`. `reads` has rows of two numbers; `read_ms`, `price` and `fee` are arrays of three. Return a `Design`, or `null` (Java) or `nullopt` (C++) when no design holds.
- JavaScript: `need` is an object. Return `{ hot_days, warm_days }` or `null`.
- In Java, `simulate` and `report` belong to `Simulator`.
- In a Java `Design`, `hot_days` and `warm_days` are `hotDays` and `warmDays`.
- An exact fraction is a `Frac`, made of whole numbers: `new Frac(80, 100)` with `plus`, `minus`, `times`, `over`, `atMost`, `below` and `up` in Java and JavaScript, `Frac(80, 100)` with `+`, `-`, `*`, `/`, `<`, `<=` and `up` in C++.
