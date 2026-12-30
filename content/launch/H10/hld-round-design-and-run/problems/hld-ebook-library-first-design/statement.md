**Make the first design of a state's free e-book library for schools: return how many app servers, how much cache in each, and how many file servers to rent.** Write `plan(need)`. It returns `{"servers": s, "cache_gb": g, "file_servers": f}`, or `None` when no design holds every need.

`need` is a dict. At the peak, pupils make `searches` searches and `opens` book opens a second. The simulator works like this:

- **App servers.** Every search and every open is one request. One server can take `server_rps` requests a second.
- **Cache.** **Each** app server has its own cache of `g` GB, with the same popular books in it. `hits` is a list of `[gb, percent]`, sizes rising. The cache answers the percent of the opens in the last row whose `gb` is at most `g`. The first row is `[0, 0]`.
- **File servers.** They send the book for every other open. One can send `link_mbps` megabits a second.
- **Storage.** There are `books` books of `book_mb` MB. The file servers hold **two copies** of every book, in the cache or not. One has a disk of `disk_gb` GB.

1 GB = 1000 MB, 1 byte = 8 bits, and nothing is rounded.

A design holds when all four are true:

- `servers`: with one app server down, the others share all requests equally, and each has at most 75% of `server_rps`;
- `disk`: the two copies fit on the disks of all file servers together;
- `network`: with one file server down, the others share the sending equally, and each sends at most 70% of `link_mbps`;
- `cost`: `servers * (server_price + g * gb_price) + file_servers * file_price` is at most `budget`.

With only one server of a kind, nobody is left when it is down: `servers` or `network` fails.

Ranges: `servers` 1 to 100, `cache_gb` 0 to 256, `file_servers` 1 to 200, whole numbers. **Any design that holds is right.** You may call `simulate(need, design)` and `report(need, design)`.

**In Java, C++ and JavaScript.**

- Java and C++: `need` is an object with the same names, such as `need.server_rps`. `hits` has rows of two numbers. Return a `Design`, or `null` (Java) or `nullopt` (C++) when no design holds.
- JavaScript: `need` is an object. Return `{ servers, cache_gb, file_servers }` or `null`.
- In Java, `simulate` and `report` belong to `Simulator`, and the `cache_gb` and `file_servers` of a `Design` are `cacheGb` and `fileServers`.
- An exact fraction is a `Frac`, made of whole numbers: `new Frac(80, 100)` with `plus`, `minus`, `times`, `over`, `atMost`, `below` and `up` in Java and JavaScript, `Frac(80, 100)` with `+`, `-`, `*`, `/`, `<`, `<=` and `up` in C++.
