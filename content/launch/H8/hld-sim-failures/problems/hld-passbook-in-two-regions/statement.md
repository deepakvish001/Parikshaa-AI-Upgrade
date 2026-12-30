**Design the second region of a bank's passbook so that every disaster on a list stays within its limits.** Write `plan(need)`. It returns `{"standby": n, "sync": y, "ship_min": s, "snap_h": g}`, or `None` when no design holds every need.

- `standby`: servers kept running in the second region. The passbook needs `servers` there; the missing `max(0, servers - n)` are started one after another, `start_min` minutes each.
- `sync`: the log of entries is stored in the second region, even when no server runs there. With `1` every entry waits until it is stored; `ship_min` then has no effect but must be in range. With `0` the log is sent every `ship_min` minutes and takes `send_min` minutes.
- `snap_h`: hours between two snapshots.

Each of the `disasters` has a `kind` and `minutes`. `loss` is how many minutes of entries are lost, `back` how many minutes the bank is closed:

| `kind` | loss | back |
|---|---|---|
| `region`: the first region is gone, noticed after `minutes` | `0` with `sync` 1, else `s + send_min` | `minutes` + starting the missing servers + `prepare` |
| `garbled`: a bad program spoils all copies, noticed after `minutes` | `60 * g + minutes` | `minutes + load_min` |
| `link`: the line between the regions is cut for `minutes` | `0` | `minutes` with `sync` 1, else `0` |

`prepare` depends on the standby:

- `n = 0`: load a snapshot and replay the log since then: `load_min + 60 * g / replay`;
- `n ≥ 1`, `sync` 0: replay the last shipment: `s / replay`;
- `n ≥ 1`, `sync` 1: `0`.

A design holds when all four are true:

- `loss`: for each disaster the loss is at most its `loss_min`;
- `back`: for each disaster the time is at most its `back_min`;
- `entry`: `own_ms`, plus `trip_ms` with `sync` 1, is at most `limit_ms`;
- `cost`: `n * server_price + (24 / g) * snap_price`, plus `sync_price` with `sync` 1 or `(1440 / s) * ship_price` with `sync` 0, is at most `budget`.

Nothing is rounded. Ranges, whole numbers: `standby` 0 to 12, `sync` 0 or 1, `ship_min` 1 to 60, `snap_h` 1 to 48. **Any design that holds is right.** Trying every design is too slow. You may call `simulate(need, design)` and `report(need, design)`.

**In Java, C++ and JavaScript.**

- Java and C++: `need` is an object with the same names, such as `need.send_min`. `disasters` is a list of `Disaster`, with `kind`, `minutes`, `loss_min` and `back_min`.
- Java and C++: return a `Design`, or `null` (Java) or `nullopt` (C++) when no design holds. `sync` is `0` or `1` there too.
- JavaScript: `need` is an object. Return `{ standby, sync, ship_min, snap_h }` or `null`; `sync` is `0` or `1`, not `true`.
- In Java, `simulate` and `report` belong to `Simulator`.
- In a Java `Design`, `ship_min` and `snap_h` are `shipMin` and `snapH`.
- An exact fraction is a `Frac`, made of whole numbers: `new Frac(80, 100)` with `plus`, `minus`, `times`, `over`, `atMost`, `below` and `up` in Java and JavaScript, `Frac(80, 100)` with `+`, `-`, `*`, `/`, `<`, `<=` and `up` in C++.
