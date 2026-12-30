**A second-hand book exchange has outgrown its database: choose the machine's size, the replicas and the cache that hold every need within one budget.** Write `plan(need)`. It returns `{"size": z, "replicas": r, "cache_gb": g}`, or `None` when no design holds every need.

At the peak there are `pages` book pages, `searches` and `writes` a second.

- **Machine.** `machines` is a list of `[units, price]`, small to big. `size` is the place in it, from 0. A machine can do `units` units of work a second.
- **Cache.** `hits` is a list of `[gb, percent]`. The last row whose `gb` is not above `cache_gb` says which percent of the **pages** the cache answers. Searches never come from the cache.
- **Copies.** The primary and the `replicas` are `1 + replicas` copies, **all of the same size**. They share the other pages (1 unit each) and all searches (`search_units` each) equally. **Every copy does all the writes** (`write_units` each).
- `busy` of a copy is its work a second divided by `units`.
- **Read time.** A page from the cache takes 1 ms. Any other page, and every search, takes `1 + db_ms / (1 - busy)` ms. At `busy` 1 or more the copies cannot keep up and `read_time` fails.
- **Lag.** With 1 replica or more, a write shows on the replicas after `apply_ms / (1 - w)` ms, where `w` is the work of the writes alone divided by `units`.

Nothing is rounded. A design holds when all four are true:

- `database`: `busy` is at most 75%;
- `read_time`: the mean over all pages and searches is at most `limit_ms`;
- `lag`: there are 0 replicas, or `w` is below 1 and the lag is at most `lag_limit_ms`;
- `cost`: `(1 + replicas) * price + cache_gb * gb_price` is at most `budget`.

Ranges: `size` a place in `machines`, `replicas` 0 to 20, `cache_gb` 0 to 512, whole numbers. **Any design that holds is right.** You may call `simulate(need, design)` and `report(need, design)`.

**In Java, C++ and JavaScript.**

- Java and C++: `need` is an object with the same names, such as `need.search_units`. `machines` and `hits` have rows of two numbers. Return a `Design`, or `null` (Java) or `nullopt` (C++) when no design holds.
- JavaScript: `need` is an object. Return `{ size, replicas, cache_gb }` or `null`.
- In Java, `simulate` and `report` belong to `Simulator`, and in a `Design` `cache_gb` is `cacheGb`.
- An exact fraction is a `Frac`, made of whole numbers: `new Frac(80, 100)` with `plus`, `minus`, `times`, `over`, `atMost`, `below` and `up` in Java and JavaScript, `Frac(80, 100)` with `+`, `-`, `*`, `/`, `<`, `<=` and `up` in C++.
