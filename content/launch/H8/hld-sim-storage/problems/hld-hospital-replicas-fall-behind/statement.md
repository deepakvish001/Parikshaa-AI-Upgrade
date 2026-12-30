**Design the database of a hospital's appointment desk: return which machine to rent, how many read replicas, and how often the primary sends them its writes.** Write `plan(need)`. It returns `{"machine": i, "replicas": r, "batch_ms": b}`, or `None` when no design holds every need.

`need` is a dict. `machines` lists the types as `[units, price]`: the work units a machine can do in a second, and its price in rupees. The primary and all replicas are of the one type `machine`, a place in this list from 0. Reading once costs 1 unit. The simulator works like this, with no rounding:

- **Writes.** There are `writes` a second. Each costs `write_units` units on the primary **and again on every replica**.
- **Primary.** It takes the writes and the `desk` reads a second of the staff, who must see the newest data.
- **Replicas.** They share the patients' `lookups` reads a second equally. Every `batch_ms` ms the primary sends a batch, even an empty one. Taking a batch costs each replica `batch_units` units more, so that is `batch_units * 1000 / batch_ms` units a second. Sending costs the primary nothing.
- **Busy.** For each machine, `busy` is its units of work a second divided by `units`.
- **Behind.** A replica is `batch_ms + apply_ms / (1 - busy)` ms behind, with its own `busy`. At `busy` 1 or more it never catches up, and `behind` fails.

A design holds when all four are true:

- `primary`: the primary's `busy` is at most 70%;
- `replicas`: a replica's `busy` is at most 80%;
- `behind`: a replica is at most `limit_ms` ms behind;
- `cost`: `(1 + replicas) * price` is at most `budget`.

Ranges: `machine` is a place in the list, `replicas` 1 to 60, `batch_ms` 1 to 500, whole numbers. **Any design that holds is right.** The program below your function has the simulator; you may call `simulate(need, design)` and `report(need, design)`.

**In Java, C++ and JavaScript.**

- Java and C++: `need` is an object with the same names, such as `need.write_units`. `machines` is a list of `Machine` with `units` and `price`. Return a `Design`, or `null` (Java) or `nullopt` (C++) when no design holds.
- JavaScript: `need` is an object, and `machines` has rows `[units, price]`. Return `{ machine, replicas, batch_ms }` or `null`.
- In Java, `simulate` and `report` belong to `Simulator`.
- In a Java `Design`, `batch_ms` is `batchMs`.
- An exact fraction is a `Frac`, made of whole numbers: `new Frac(80, 100)` with `plus`, `minus`, `times`, `over`, `atMost`, `below` and `up` in Java and JavaScript, `Frac(80, 100)` with `+`, `-`, `*`, `/`, `<`, `<=` and `up` in C++.
