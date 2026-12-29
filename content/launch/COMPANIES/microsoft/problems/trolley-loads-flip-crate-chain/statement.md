`n` crates form one chain: crate `i` has weight `weight[i]` and `next[i]`, the number of the crate behind it (`0` for the last). The chain starts at crate `head`. **Return the crate numbers in the order they come out.**

- Walk the chain from the front and add crates to the current load one by one.
- **As soon as the load's total weight is `limit` or more, the load is closed**, and the next crate starts a new load.
- **The crates of every closed load come out in reverse order.**
- The crates left at the end that never reach `limit` **keep their order**.

Write `flipLoads(n, limit, head, weight, next)` (in Python and C: `flip_loads`).
