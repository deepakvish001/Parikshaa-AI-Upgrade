**Design the notice feed of a panchayat app: return up to which size an account's notices are pushed to followers, and how many workers and store nodes to rent.** Write `plan(need)`. It returns `{"line": a, "workers": w, "nodes": n}`, or `None` when no design holds every need.

`users` people follow accounts of wards, villages and districts. `need["groups"]` is a list of `[followers, accounts, posts]`, sizes rising: `accounts` accounts have `followers` followers each, and all of them together post `posts` notices an hour. All users together open the app `opens` times a second. Exact fractions are used:

- **Line.** Groups with `followers <= a` are pushed, others pulled.
- **Push.** A pushed notice is written once for each follower. `pushes` a second is the sum of `followers * posts / 3600` over the pushed groups.
- **Pull.** `pulled` is the sum of `followers * accounts / users` over the pulled groups: how many such accounts a user follows on average. One opening makes `1 + pulled` lookups, one after another.
- **Store.** The nodes equally share `pushes + opens * (1 + pulled)` operations a second, however few the workers are. `busy` is a node's share divided by `node_ops`.
- **Slowing.** With `busy` below 1, a lookup takes `read_ms / (1 - busy)` ms, and a push `write_ms / (1 - busy)` ms. With `busy` 1 or more, `open_time` and `reach` always fail.
- **Reach.** Each worker makes one push after another, so all make `rate = w * 1000 * (1 - busy) / write_ms` a second. A notice of the largest pushed group reaches everyone in `followers / (rate - pushes)` seconds. If `rate <= pushes`, `reach` fails. With no group pushed, it holds.

A design holds when all four are true:

- `store`: `busy` is at most 70%;
- `open_time`: the lookups of one opening together take at most `open_ms`;
- `reach`: the time above is at most `reach_s`;
- `cost`: `w * worker_price + n * node_price` is at most `budget`.

Whole numbers: `line` 0 to 10000000, `workers` 0 to 500, `nodes` 1 to 100. **Any design that holds is right.** You may call `simulate(need, design)` and `report(need, design)`, given below.

**In Java, C++ and JavaScript.**

- Java and C++: `need` is an object with the same names, such as `need.node_ops`. `need.groups` is a list of `Group`: `group.followers()`, `group.accounts()`, `group.posts()` in Java, the same without `()` in C++.
- Java and C++: return a `Design`, or `null` (Java) or `nullopt` (C++) when no design holds.
- JavaScript: `need` is an object, and each group is `[followers, accounts, posts]`. Return `{ line, workers, nodes }` or `null`.
- In Java, `simulate` and `report` belong to `Simulator`.
- An exact fraction is a `Frac`, made of whole numbers: `new Frac(80, 100)` with `plus`, `minus`, `times`, `over`, `atMost`, `below` and `up` in Java and JavaScript, `Frac(80, 100)` with `+`, `-`, `*`, `/`, `<`, `<=` and `up` in C++.
