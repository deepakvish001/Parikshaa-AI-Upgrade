A godown keeps `n` crates in one chain. Crate `i` has weight `weight[i]` and a tag `next[i]`: the number of the crate right behind it (`0` for the last one). The chain starts at crate `head`.

The crates leave in trolley loads. Walk the chain from the front and put crates into the current load one by one. **As soon as the total weight of the load is `limit` or more, the load is closed**, and the next crate starts a new load. A trolley is emptied from the top, so **the crates of every closed load come out in reverse order**. The crates left at the end that never reach `limit` are moved by hand and **keep their order**.

Write `flipLoads(n, limit, head, weight, next)` (in Python and C: `flip_loads`) that returns the crate numbers in the order they come out.
