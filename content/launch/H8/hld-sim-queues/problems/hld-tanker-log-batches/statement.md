**Design the writer of a city's water tanker GPS logs: return how many logs make a batch full, how long a batch may stay open, and how many writers run.** Write `plan(need)`. It returns `{"batch": b, "wait_ms": w, "writers": k}`, or `None` when no design holds every need.

`need` is a dict. `hours` is a list of `[rate, count]`: during `count` hours of the day, `rate` logs come every second. The simulator takes each row by itself:

- **Arrive.** One log comes every `1000 / rate` ms, exactly.
- **Close.** The first log opens a batch at time 0. The batch closes when it has `b` logs or when `w` ms have passed, whichever is first. A log that comes exactly at `w` ms is still in it. So a batch has `n = min(b, floor(rate * w / 1000) + 1)` logs. It closes after `(b - 1) * 1000 / rate` ms when `n` is `b`, and after `w` ms when `n` is smaller. The next log opens the next batch.
- **Write.** A batch goes to storage in one write. It takes `write_ms = fixed_ms + n * log_us / 1000`. Waiting for a writer is ignored.
- **Count.** `rate / n` batches come every second. `busy = (rate / n) * write_ms / (1000 * k)`. The row makes `count * 3600 * rate / n` writes a day; this count is exact, whole or not.

Nothing above is rounded except by the `floor`. A design holds when all four are true:

- `delay`: in every row, closing time plus `write_ms` is at most `limit_ms`;
- `lost`: in every row, `n` is at most `max_lost` (a batch not yet written is lost in a crash);
- `busy`: in every row, `busy` is at most 80%;
- `cost`: `k * writer_price` plus all writes of the day `* write_price / 1000000` is at most `budget`.

Ranges: `batch` 1 to 500, `wait_ms` 0 to 5000, `writers` 1 to 100, whole numbers. **Any design that holds is right.** The program has the simulator; you may call `simulate(need, design)` and `report(need, design)`.

**In Java, C++ and JavaScript.**

- Java and C++: `need` is an object with the same names, such as `need.limit_ms`. `hours` has rows of two numbers. Return a `Design`, or `null` (Java) or `nullopt` (C++) when no design holds.
- JavaScript: `need` is an object. Return `{ batch, wait_ms, writers }` or `null`.
- The results of `simulate` are exact: `delay`, `busy` and `cost` are of the class `Frac`, which is written in the program.
- In Java, `wait_ms` of the design is `waitMs`, and `simulate` and `report` belong to `Simulator`.
- An exact fraction is a `Frac`, made of whole numbers: `new Frac(80, 100)` with `plus`, `minus`, `times`, `over`, `atMost`, `below` and `up` in Java and JavaScript, `Frac(80, 100)` with `+`, `-`, `*`, `/`, `<`, `<=` and `up` in C++.
