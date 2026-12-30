**Design the pipeline that stores temperature readings from potato cold stores and warns by SMS within ten seconds.** Write `plan(need)`. It returns `{"partitions": p, "workers": w, "batch": b, "checkers": c, "nodes": n}`, or `None` when no design holds every need.

`need` is a dict. `sensors` sensors each send a reading every `every_s` seconds: `r = sensors / every_s` readings a second.

- **Queue.** It has `p` partitions. One takes in `part_rps` new readings a second; reading out has no limit. A worker or checker may read several partitions, but none shares one with another of its kind.
- **Workers.** They share the readings equally and store them in batches of `b`. One batch takes `m = call_ms + b * row_ms` ms, so a worker at full speed writes `1000 / m` batches a second.
- **Alerts, when `c` is 0.** A reading waits `b * w / r` seconds until its batch is full, then `m` ms until a worker has written and checked it.
- **Alerts, when `c` is 1 or more.** The checkers read the queue themselves and check each reading after 1 second.
- The SMS then takes `sms_s` seconds more.
- **Store.** One node takes `node_writes` batches a second and has a disk of `node_gb` GB. Readings of 200 bytes are kept `keep_days` days of 86,400 s; 1 GB is 10^9 bytes.

Nothing is rounded. A design holds when all five are true:

- `queue`: `r` is at most `p * part_rps`, and `p` is at least `w` and at least `c`;
- `alerts`: the SMS arrives at most 10 seconds after the reading; with `c` 1 or more, also `r` is at most `c * check_rps`;
- `catch_up`: after the store was away for `away_s` seconds, all workers at full speed write the pile and the new readings, `r * (away_s + catch_s)` in all, within `catch_s` seconds;
- `store`: `n` nodes take the batches of all workers at full speed, as after an outage, and their disks hold all readings kept;
- `cost`: `p * part_price + (w + c) * worker_price + n * node_price` is at most `budget`.

Ranges: `partitions`, `workers` 1 to 200, `batch` 1 to 500, `checkers` 0 to 200, `nodes` 1 to 100, whole numbers. **Any design that holds is right.** You may call `simulate` and `report`.

**In Java, C++ and JavaScript.**

- Java and C++: `need` is an object with the same names, such as `need.part_rps`. Return a `Design`, or `null` (Java) or `nullopt` (C++) when no design holds.
- JavaScript: `need` is an object. Return `{ partitions, workers, batch, checkers, nodes }` or `null`.
- In Java, `simulate` and `report` belong to `Simulator`.
- The bytes of all readings pass 2^31, so count them with `long` (`long long`), as the starter does. In JavaScript a number is exact up to 2^53, which is enough here.
- An exact fraction is a `Frac`, made of whole numbers: `new Frac(80, 100)` with `plus`, `minus`, `times`, `over`, `atMost`, `below` and `up` in Java and JavaScript, `Frac(80, 100)` with `+`, `-`, `*`, `/`, `<`, `<=` and `up` in C++.
