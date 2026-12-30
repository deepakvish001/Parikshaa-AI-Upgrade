**Design the read path of a college timetable site: return how many app servers, how much cache and how many database replicas to rent.** Write `plan(need)`. It returns `{"servers": s, "cache_gb": g, "replicas": r}`, or `None` when no design holds every need.

`need` is a dict: at the peak there are `reads` and `writes` a second. The simulator works like this:

- **App servers.** All requests, `reads + writes`, are shared equally by `servers`. One server can take `server_rps` requests a second.
- **Cache.** `hits` is a list of `[gb, percent]`, sizes rising. Take the last row whose `gb` is not above `g`: a cache of `g` GB answers that percent of the reads. The first row is `[0, 0]`.
- **Database.** The other reads go to the replicas, shared equally. **Every replica also takes all writes.** With `0` replicas the one primary takes the writes and these reads. One database machine can take `db_rps` a second. It is `busy = load / db_rps`.
- **Read time.** A read from the cache takes `2` ms. A read from the database takes `2 + db_ms / (1 - busy)` ms.

A design holds when all four are true:

- `servers`: no app server is loaded above 70% of `server_rps`;
- `database`: `busy` is at most 80%;
- `read_time`: the mean time over all reads, from cache and database, is at most `limit_ms`; it fails when `busy` is 1 or more;
- `cost`: `servers * server_price + g * gb_price + replicas * replica_price` is at most `budget`.

Ranges: `servers` 1 to 500, `cache_gb` 0 to 512, `replicas` 0 to 50, whole numbers. Nothing is rounded. **Any design that holds is right.** The program below your function has the simulator; you may call `simulate(need, design)` and `report(need, design)`.

**In Java, C++ and JavaScript.**

- Java and C++: `need` is an object with the same names, such as `need.server_rps`. `hits` has rows of two numbers. Return a `Design`, or `null` (Java) or `nullopt` (C++) when no design holds.
- JavaScript: `need` is an object. Return `{ servers, cache_gb, replicas }` or `null`.
- In Java, `simulate` and `report` belong to `Simulator`.
- In a Java `Design`, `cache_gb` is `cacheGb`.
- An exact fraction is a `Frac`, made of whole numbers: `new Frac(80, 100)` with `plus`, `minus`, `times`, `over`, `atMost`, `below` and `up` in Java and JavaScript, `Frac(80, 100)` with `+`, `-`, `*`, `/`, `<`, `<=` and `up` in C++.
