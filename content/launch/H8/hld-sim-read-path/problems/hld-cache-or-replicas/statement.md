**Design the read path of a college timetable site: return how many app servers, how much cache and how many database replicas to rent.** Write `plan(need)`. It returns `{"servers": s, "cache_gb": g, "replicas": r}`, or `None` when no design holds every need.

`need` is a dict: at the peak there are `reads` and `writes` a second. The simulator works like this:

- **App servers.** All requests are shared equally by `servers`. One server can take `server_rps` requests a second.
- **Cache.** `hits` is a list of `[gb, percent]`, sizes rising. A cache of `g` GB answers the percent of the last row whose `gb` is not above `g`. The first row is `[0, 0]`.
- **Database.** The other reads go to the replicas, shared equally. **Every replica also takes all writes.** With `0` replicas the one primary takes the writes and these reads. One database machine can take `db_rps` a second. It is `busy = load / db_rps`.
- **Read time.** A read from the cache takes `2` ms. A read from the database takes `2 + db_ms / (1 - busy)` ms.

A design holds when all four are true:

- `servers`: no app server is loaded above 70% of `server_rps`;
- `database`: `busy` is at most 80%;
- `read_time`: the mean over all reads is at most `limit_ms`;
- `cost`: `servers * server_price + g * gb_price + replicas * replica_price` is at most `budget`.

Ranges: `servers` 1 to 500, `cache_gb` 0 to 512, `replicas` 0 to 50, whole numbers. **Any design that holds is right.** The program below your function has the simulator; you may call `simulate(need, design)` and `report(need, design)`.
