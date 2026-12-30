**Design a live kabaddi score service for the match-winning raid: poll or push, how often, how many edge and origin servers.** Write `plan(need)`. It returns `{"push": p, "every": e, "keep": k, "edges": n, "origins": m}`, or `None` when no design holds every need.

At the raid `viewers` people are watching and `joiners` more have just opened the app: `W = viewers + joiners` phones, shared equally by the edge servers. An edge can do `edge_ops` operations a second, an origin `origin_ops`.

**Poll** (`push` is `0`). Each phone asks its edge every `e` seconds:

- an answer is 1 operation: all edges together do `W / e` a second;
- an edge keeps an answer for `k` seconds, and there are `answers` different ones, which each edge fetches itself: all origins together do `min(n * answers / k, W / e)` a second; with `k = 0`, `W / e`;
- the score on a phone is at most `e + k` seconds old.

**Push** (`push` is `1`). Each phone stays connected to its edge; `e` and `k` mean nothing, but must be in their ranges:

- the raid makes `burst` updates, and the edges send each one to every phone, 1 operation each. They use 80% of their power for it, so the sending takes `W * burst / (0.8 * n * edge_ops)` seconds;
- all origins together do `n * answers * burst` a second.

One origin may fail, so only `m - 1` origins count. Nothing is rounded. A design holds when all four are true:

- `edge`: poll: the edges do at most 80% of `n * edge_ops`; push: `W` is at most `n * edge_conns`;
- `origin`: the origins do at most 80% of `(m - 1) * origin_ops`;
- `fresh`: poll: `e + k` is at most `late_s`; push: the sending takes at most `late_s` seconds;
- `cost`: `n * edge_price + m * origin_price` is at most `budget`.

Ranges: `every` 1 to 60, `keep` 0 to 60, `edges` 1 to 500, `origins` 2 to 50, whole numbers. **Any design that holds is right.** You may call `simulate` and `report` below your function.

**In Java, C++ and JavaScript.**

- Java and C++: `need` is an object with the same names, such as `need.edge_ops`. Return a `Design`, or `null` (Java) or `nullopt` (C++) when no design holds.
- JavaScript: `need` is an object. Return `{ push, every, keep, edges, origins }` or `null`.
- `push` is a number in every language, `0` or `1`.
- In Java, `simulate` and `report` belong to `Simulator`.
- An exact fraction is a `Frac`, made of whole numbers: `new Frac(80, 100)` with `plus`, `minus`, `times`, `over`, `atMost`, `below` and `up` in Java and JavaScript, `Frac(80, 100)` with `+`, `-`, `*`, `/`, `<`, `<=` and `up` in C++.
