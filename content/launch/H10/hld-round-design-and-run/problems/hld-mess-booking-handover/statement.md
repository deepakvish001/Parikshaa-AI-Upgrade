**Another team hands you its design of a hostel mess booking system: change at most three of its five numbers so that every need holds.** Write `mend(need)`. It returns the whole new design `{"servers": s, "pool": p, "cache_s": c, "replicas": r, "cores": k}`, or `None` when no such change exists.

`need` is a dict, and `need["design"]` is the design as handed over. When booking opens, `views` menu views and `bookings` bookings arrive a second.

- **App servers.** Every view and every booking is one request. One server can take `server_rps` requests a second.
- **Menu cache.** There are `pages` menu pages. **Each** server keeps its own copy of each for `c` seconds. So the database gets `s * pages / c` page reads a second, but never more than `views`. With `c = 0` every view is a read.
- **Database.** One primary and `r` replicas, all machines with `k` cores. A core does 1000 ms of work a second. A booking is `write_ms` ms of work on the primary **and again on every replica**. A page read is `read_ms` ms of work on one machine: the replicas share all reads equally; with `r = 0` the primary does them.
- **Connections.** Every server keeps `p` connections open to every database machine. Each machine, primary or replica, allows `k * core_conns`. Each booking uses one of the primary's for `write_ms` ms; page reads do not count for connections.

Nothing is rounded. A design holds when all five are true:

- `servers`: requests a second at most 75% of `s * server_rps`;
- `connections`: `s * p` is at most `k * core_conns`, and `bookings * write_ms` is at most 80% of `1000 * s * p`;
- `database`: no machine has more work a second than 70% of `1000 * k` ms;
- `cost`: `s * server_price + (1 + r) * k * k * core_price` is at most `budget`;
- `changes`: at most three of the five numbers differ from `need["design"]`.

Ranges: `servers` 1 to 60, `pool` 1 to 50, `cache_s` 0 to `fresh_s`, `replicas` 0 to 8, `cores` 1 to 64, whole numbers. **Any design that holds is right**, also the old one, if it does. You may call `simulate` and `report`.

**In Java, C++ and JavaScript.**

- Java and C++: `need` is an object with the same names, such as `need.server_rps`. `need.design` is a `Design`. Return a `Design`, or `null` (Java) or `nullopt` (C++) when no such change exists.
- JavaScript: `need` is an object. Return `{ servers, pool, cache_s, replicas, cores }` or `null`.
- In Java, `simulate` and `report` belong to `Simulator`, and the `cache_s` of a `Design` is `cacheS`.
- An exact fraction is a `Frac`, made of whole numbers: `new Frac(80, 100)` with `plus`, `minus`, `times`, `over`, `atMost`, `below` and `up` in Java and JavaScript, `Frac(80, 100)` with `+`, `-`, `*`, `/`, `<`, `<=` and `up` in C++.
