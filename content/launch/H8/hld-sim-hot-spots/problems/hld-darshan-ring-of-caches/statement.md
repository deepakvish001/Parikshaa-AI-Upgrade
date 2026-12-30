**Design the cache of a temple's live darshan page: return how many cache nodes to rent, how many points each has on the ring, and how many of the hottest items each app server keeps itself.** Write `plan(need)`. It returns `{"nodes": n, "points": v, "local": k}`, or `None` when no design holds every need.

`need["items"]` is a list of `[id, rps]`, hottest first: the video segment, the queue status and so on, with their reads a second on the festival day. The simulator works like this:

- **Hash.** `spot(x) = (x * x * 31 + x * 97 + 13) % 10007`.
- **Ring.** Nodes and points are numbered from 0. Point `j` of node `i` lies at `spot((i + 1) * 1009 + j * 97)`. An item lies at `spot(id)`. It belongs to the node of the first point at its place or after it; after the last point comes the first one again. If two nodes have a point at the same place, the smaller node number owns it.
- **Local layer.** Each of the `apps` app servers keeps the first `k` items of the list. It asks the ring for such an item once every `ttl_s` seconds. So the item's reads on its node fall to `ceil(apps / ttl_s)` a second, or stay at `rps` if that is less.
- **Load.** A node's load is the sum of its items' reads.

A design holds when all four are true:

- `load`: no node has more than 70% of `node_rps`;
- `one_down`: whichever single node fails, its points leave the ring, the items are looked up again, and no other node has more than 95% of `node_rps`. With 1 node this fails;
- `table`: `n * v` is at most `max_points`;
- `cost`: `n * node_price + apps * k * local_price` is at most `budget`.

Whole numbers: `nodes` 1 to 12, `points` 1 to 40, `local` 0 to 20. A `k` above the length of the list keeps all items, but `cost` counts the full `k`. **Any design that holds is right.** You may call `spot(x)`, `simulate(need, design)` and `report(need, design)`, given below.

**In Java, C++ and JavaScript.**

- Java and C++: `need` is an object with the same names, such as `need.node_rps`. `items` has rows of two numbers. Return a `Design`, or `null` (Java) or `nullopt` (C++) when no design holds.
- JavaScript: `need` is an object. Return `{ nodes, points, local }` or `null`.
- In Java, `spot`, `simulate` and `report` belong to `Simulator`.
