**A dairy cooperative's dashboard has five features (tank temperature, milk collected, trucks, quality, farmers' pay): decide which are counted live and which in batches, and how many workers to rent, within one budget.** Write `plan(need)`. It returns a design, or `None` when no design holds every need.

A design has seven whole numbers:

- `f1` to `f5`: the mode of each feature. `0` is live. `1`, `2` and `3` are batch: a run starts every 10, 60 or 1440 minutes;
- `batch_workers` and `live_workers`, each 0 to 200.

`need["features"]` lists the five features. Each has `events` a second, `scan_s` (the seconds that 1 batch worker needs for one run), `run_price`, `stale_min` and `exact`.

**Batch.** At midnight **every** batch feature has a run, so we look at that moment. The runs go one after another, `f1` to `f5`. All batch workers share each run: it takes `scan_s / batch_workers` seconds. A run **ends** after its own time and that of all the batch runs before it. With 0 batch workers no run ends, so `fresh` and `done` both fail if there is a batch feature.

**Live.** The live features share the live workers. One takes `worker_eps` events a second.

Nothing is rounded. **The needs:**

- `fresh`: for each batch feature, its period plus the time at which its midnight run ends is at most `stale_min` minutes. A live feature is always fresh;
- `done`: the last midnight run ends after at most the shortest period among the batch features, else runs pile up. True without a batch feature;
- `live`: the `events` of all live features together are at most 70% of `live_workers * worker_eps`;
- `exact`: no feature with `exact` 1 is live, because entries that come late change its sums;
- `cost`: the cost of a day is at most `budget`. Prices are for a day, `run_price` for one run. Add up `batch_price` for each batch worker, `live_price` for each live worker, `stream_price` once if 1 feature or more is live, and `run_price` for each batch run (144, 24 or 1 a day for a feature).

**Any design that holds is right.** You may call `simulate(need, design)` and `report(need, design)`.

**In Java, C++ and JavaScript.**

- Java and C++: `need` is an object with the same names, such as `need.worker_eps`. Each of `need.features` is a `Feature`. Return a `Design`, or `null` (Java) or `nullopt` (C++) when no design holds.
- Java and C++: the `modes` of a `Design` holds `f1` to `f5`, in this order.
- JavaScript: `need` is an object. Return `{ f1, f2, f3, f4, f5, batch_workers, live_workers }` or `null`.
- In Java, `simulate` and `report` belong to `Simulator`, and in a `Design` `batch_workers` is `batchWorkers` and `live_workers` is `liveWorkers`.
