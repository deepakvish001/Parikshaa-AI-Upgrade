**Design the servers of a small-town newspaper's site: return how many servers to rent, and how many workers to run on each.** Write `plan(need)`. It returns `{"servers": s, "workers": w}`, or `None` when no design holds every need.

In one second, `public` articles are opened; they are the same for everybody. In the same second, subscribers open `members` pages of their own, with their name and saved news, so **a member page is never cached**. `need` is a dict; the simulator works like this:

- **Memory.** Each server has `ram_mb` MB. Each worker takes `worker_mb`. **What the workers leave free is that server's article cache.** If they take more than there is, the free memory counts as 0.
- **Cache.** `hits` is a list of `[mb, percent]`, sizes rising. Say `f` MB are free. Take the last row whose `mb` is not above `f`: that percent of the articles are hits. The first row is `[0, 0]`. The percent does not depend on `servers`.
- **Work.** A worker makes one page at a time: a hit takes `hit_ms`, any other article `miss_ms`, a member page `member_ms`. All pages are shared equally by all workers of all servers. `busy` = all work that arrives in a second (ms) `/ (servers * workers * 1000)`.
- **Database.** An article that is not a hit makes 1 query. A member page makes `member_queries`.

A design holds when all five are true:

- `memory`: `workers * worker_mb` is at most `ram_mb`;
- `workers`: `busy` is at most 70%;
- `database`: there are at most `db_limit` queries a second;
- `member_time`: `member_ms / (1 - busy)` is at most `member_limit_ms`; it fails when `busy` is 1 or more;
- `cost`: `servers * server_price` is at most `budget`.

Ranges: `servers` 1 to 200, `workers` 1 to 64, whole numbers. Nothing is rounded. **Any design that holds is right.** The program below your function has the simulator; you may call `simulate(need, design)` and `report(need, design)`.

**In Java, C++ and JavaScript.**

- Java and C++: `need` is an object with the same names, such as `need.ram_mb`. `hits` has rows of two numbers. Only `public` has a different name, `need.public_`, because it is a reserved word there. Return a `Design`, or `null` (Java) or `nullopt` (C++) when no design holds.
- JavaScript: `need` is an object. Return `{ servers, workers }` or `null`.
- In Java, `simulate` and `report` belong to `Simulator`.
- An exact fraction is a `Frac`, made of whole numbers: `new Frac(80, 100)` with `plus`, `minus`, `times`, `over`, `atMost`, `below` and `up` in Java and JavaScript, `Frac(80, 100)` with `+`, `-`, `*`, `/`, `<`, `<=` and `up` in C++.
