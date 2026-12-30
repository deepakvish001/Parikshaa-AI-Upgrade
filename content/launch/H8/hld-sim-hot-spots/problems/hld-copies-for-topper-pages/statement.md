**Design the cache of a board-exam result site: return how many cache nodes to rent, how many of the hottest pages get copies, and how many copies each.** Write `plan(need)`. It returns `{"nodes": n, "hot": h, "copies": c}`, or `None` when no design holds every need.

`need["pages"]` is a list of `[id, rps, mb]`, hottest first: the page's number, its reads a second at the peak, and its size. The simulator works like this:

- **Copies.** The first `h` pages of the list have `c` copies each. Every other page has 1 copy. With `h` = 0, `c` changes nothing.
- **Placement.** Nodes are numbered from 0. The first copy of a page is on node `id % n`, and each further copy is on the next number. After node `n - 1` comes node 0.
- **Load.** The reads of a page are shared equally by its copies, rounded up: each copy takes `ceil(rps / copies)` reads a second. A node's load is the sum over the copies on it.
- **Memory.** Each copy takes the page's full `mb` on its node.
- **Correction.** When marks change, the copies of the page are written one after another, `write_ms` each.

A design holds when all four are true:

- `load`: no node takes more than 75% of `node_rps`;
- `memory`: no node holds more than `node_mb`;
- `fresh`: the page with the most copies is corrected in at most `fresh_ms`, so `copies * write_ms <= fresh_ms` (with `h` = 0, that is 1 copy);
- `cost`: `n * node_price + h * (c - 1) * copy_price` is at most `budget`.

Ranges, in whole numbers: `nodes` 1 to 24, `hot` 0 to the number of pages, `copies` 1 to 12 and never more than `nodes`, even with `h` = 0. **Any design that holds is right.** The program below your function has the simulator; you may call `simulate(need, design)` and `report(need, design)`.
