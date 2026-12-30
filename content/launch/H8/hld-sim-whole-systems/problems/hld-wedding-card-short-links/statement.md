**Design a short-link service for wedding cards: return how many servers, how much cache and how many database shards to rent.** Write `plan(need)`. It returns `{"servers": s, "cache_gb": g, "shards": d}`, or `None` when no design holds every need.

A read opens a link; a write makes a new one. `day` lists the parts of a day as `[hours, reads, writes]`: for `hours` hours, `reads` reads and `writes` writes come **each second**. The hours add up to 24. The simulator works like this:

- **Cache.** `hits` is a list of `[gb, percent]`, both rising from `[0, 0]`. Take the last row whose `gb` is at most `cache_gb`: the cache answers `percent` % of the reads. These are hits; the other reads are misses.
- **Servers.** A hit costs a server 1 unit of work. A miss costs `miss_units`, because the server waits for the database. A write also costs `miss_units`. The work is shared equally, and one server can do `server_units` a second.
- **Shards.** Each miss and each write goes to one shard and counts as 1 request. They are shared equally. One shard can take `shard_rps` requests a second.
- **Disk.** Every write of the day stores one link of `link_bytes` bytes, and links are kept for `keep_days` such days. So the shards together hold the writes of one day × `keep_days` × `link_bytes` bytes, shared equally. One shard has `shard_gb` GB; 1 GB is 1,000,000,000 bytes and 1 hour is 3600 seconds.

Nothing is rounded. A design holds when all four are true:

- `servers`: in every part of the day, a server does at most 70% of `server_units`;
- `shards`: in every part of the day, a shard takes at most 80% of `shard_rps`;
- `disk`: a shard's disk is at most 75% full;
- `cost`: `servers * server_price + cache_gb * gb_price + shards * shard_price` is at most `budget`.

Ranges: `servers` 1 to 200, `cache_gb` 0 to 256, `shards` 1 to 64, whole numbers. **Any design that holds is right.** You may call `simulate(need, design)` and `report(need, design)`, which stand below your function.

**In Java, C++ and JavaScript.**

- Java: `need` is an object with the same names, such as `need.shard_rps`. `day` and `hits` have rows of numbers. Return a `Design`, or `null` when no design holds. `simulate` and `report` belong to `Simulator`, and in a `Design` `cache_gb` is `cacheGb`.
- C++: `need` is the same object, `hits` holds pairs and each row of `day` is a `Part` with `hours`, `reads`, `writes`. Return a `Design` or `nullopt`.
- JavaScript: `need` is an object. Return `{ servers, cache_gb, shards }` or `null`.
- An exact fraction is a `Frac`, made of whole numbers: `new Frac(80, 100)` with `plus`, `minus`, `times`, `over`, `atMost`, `below` and `up` in Java and JavaScript, `Frac(80, 100)` with `+`, `-`, `*`, `/`, `<`, `<=` and `up` in C++.
