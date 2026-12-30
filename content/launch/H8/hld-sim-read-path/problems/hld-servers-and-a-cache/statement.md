**Design the read path of a state library's online catalogue: return how many app servers and how much cache to rent.** Write `plan(need)`. It returns `{"servers": s, "cache_gb": g}`, or `None` when no design holds every need.

Readers open the pages of book titles. The library has no money for a bigger database, so most pages must come from the cache. `need` is a dict; the simulator works like this:

- **Reads.** `shelves` is a list of `[titles, reads]`, the most read titles first. The `titles` of one shelf together get `reads` reads a second, each title the same.
- **Cache.** One GB holds `titles_per_gb` titles. The cache is filled in the order of `shelves`. When only a part of a shelf fits, that same part of its reads is answered from the cache. These reads are **hits**, all others are **misses**. Nothing is rounded.
- **Work.** A hit costs an app server `hit_ms` ms of work. A miss costs it `miss_ms` ms, because it must build the page. Each server has 4 cores, so it can do 4000 ms of work in a second. The servers share all work equally.
- **Database.** Each miss is 1 read in the database.

A design holds when all three are true:

- `servers`: the work is at most 70% of what the servers can do;
- `database`: there are at most `db_limit` misses a second;
- `cost`: `servers * server_price + cache_gb * gb_price` is at most `budget`.

Ranges: `servers` 1 to 200, `cache_gb` 0 to 256, whole numbers. **Any design that holds is right.** The program below your function has the simulator; you may call `simulate(need, design)` and `report(need, design)`.

**In Java, C++ and JavaScript.**

- Java and C++: `need` is an object with the same names, such as `need.titles_per_gb`. `shelves` has rows of two numbers. Return a `Design`, or `null` (Java) or `nullopt` (C++) when no design holds.
- JavaScript: `need` is an object. Return `{ servers, cache_gb }` or `null`.
- In Java, `simulate` and `report` belong to `Simulator`.
- In a Java `Design`, `cache_gb` is `cacheGb`.
- An exact fraction is a `Frac`, made of whole numbers: `new Frac(80, 100)` with `plus`, `minus`, `times`, `over`, `atMost`, `below` and `up` in Java and JavaScript, `Frac(80, 100)` with `+`, `-`, `*`, `/`, `<`, `<=` and `up` in C++.
