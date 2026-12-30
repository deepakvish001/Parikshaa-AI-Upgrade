**Plan the shards of a school board's marks archive for the coming years: how many to start with, how many to end with, and after which year to change.** Write `plan(need)`. It returns `{"now": a, "later": b, "split_year": y}`, or `None` when no design holds every need.

`need` is a dict. The plan covers the years 1 to `years`. The simulator works like this, with no rounding:

- **Growth.** In year `k` the archive has `gb_first + (k - 1) * gb_year` GB, and at the peak, on result day, `rps_first + (k - 1) * rps_year` lookups a second.
- **Shards.** The years 1 to `split_year` run on `now` shards, all later years on `later` shards. Data and lookups are shared equally among the shards of that year.
- **Split.** A student's marks lie on shard `id % shards`. The change comes at the end of year `split_year`, and what moves is a part of that year's GB. An `id` stays only where `id % now` equals `id % later`. That is true for `min(now, later)` of every `lcm(now, later)` ids (`lcm` is the least common multiple). So the part `min(now, later) / lcm(now, later)` stays and the rest is moved.
- **No split.** When `split_year` is `years` or more, the change never comes: `later` is not used and 0 GB are moved.

A design holds when all four are true:

- `size`: in every year a shard holds at most 80% of `shard_gb`;
- `load`: in every year a shard gets at most 70% of `shard_rps` lookups a second;
- `moved`: at most `move_gb` GB are moved;
- `cost`: one shard costs `price` rupees for one year; all shards of all years together cost at most `budget`.

Ranges: `now` and `later` 1 to 64, `split_year` 1 to 10, whole numbers; `later` may be equal to `now` or smaller. **Any design that holds is right.** The program below your function has the simulator; you may call `simulate(need, design)` and `report(need, design)`.

**In Java, C++ and JavaScript.**

- Java and C++: `need` is an object with the same names, such as `need.gb_first`. Return a `Design`, or `null` (Java) or `nullopt` (C++) when no design holds.
- JavaScript: `need` is an object. Return `{ now, later, split_year }` or `null`.
- `lcm(a, b)` is already written for you in all three languages.
- In Java, `simulate`, `report` and `lcm` belong to `Simulator`.
- In a Java `Design`, `split_year` is `splitYear`.
- An exact fraction is a `Frac`, made of whole numbers: `new Frac(80, 100)` with `plus`, `minus`, `times`, `over`, `atMost`, `below` and `up` in Java and JavaScript, `Frac(80, 100)` with `+`, `-`, `*`, `/`, `<`, `<=` and `up` in C++.
