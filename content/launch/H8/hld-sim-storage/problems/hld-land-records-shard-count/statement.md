**Design the store of a state's land records: return which machine to rent and into how many shards to split the records.** Write `plan(need)`. It returns `{"machine": i, "shards": s}`, or `None` when no design holds every need.

`need` is a dict. Each shard runs on a machine of its own, all of the same type. `machines` lists the types as `[gb, writes, price]`: the disk in GB, the writes a second one machine can take, and its price in rupees. `machine` is a place in this list, from 0. The simulator works like this, with no rounding:

- **Data.** There are `gb_now` GB today and `gb_year` GB more each year. The design must last `years` years, so `data = gb_now + gb_year * years`.
- **Largest shard.** Districts are not equal. An equal share would be `data / shards`; the largest shard holds `big_percent` percent of it: `data / shards * big_percent / 100` GB.
- **Busiest shard.** At the peak there are `writes` writes a second in all. The busiest shard takes `hot_percent` percent of an equal share: `writes / shards * hot_percent / 100`.
- **One shard.** With `shards` equal to 1 there is nothing to share: it holds all data and takes all writes, and both percents count as 100.
- **Owner search.** A search by the owner's name asks every shard and joins the answers. It takes `find_ms + ask_ms * shards` ms, also with 1 shard.

A design holds when all four are true:

- `size`: the largest shard fills at most 75% of its machine's disk (`gb`);
- `writes`: the busiest shard takes at most 60% of the machine's writes a second;
- `search`: the owner search takes at most `limit_ms`;
- `cost`: `shards * price` is at most `budget`.

Ranges: `machine` is a place in the list, `shards` 1 to 200, whole numbers. **Any design that holds is right.** The program below your function has the simulator; you may call `simulate(need, design)` and `report(need, design)`.

**In Java, C++ and JavaScript.**

- Java and C++: `need` is an object with the same names, such as `need.gb_now`. `machines` is a list of `Machine` with `gb`, `writes` and `price`. Return a `Design`, or `null` (Java) or `nullopt` (C++) when no design holds.
- JavaScript: `need` is an object, and `machines` has rows `[gb, writes, price]`. Return `{ machine, shards }` or `null`.
- In Java, `simulate` and `report` belong to `Simulator`.
- An exact fraction is a `Frac`, made of whole numbers: `new Frac(80, 100)` with `plus`, `minus`, `times`, `over`, `atMost`, `below` and `up` in Java and JavaScript, `Frac(80, 100)` with `+`, `-`, `*`, `/`, `<`, `<=` and `up` in C++.
