Ganpat kaka's dabba corner at Dadar station has become the central sorting point of the whole line. The rule is still **first come, first served**, and he still keeps the waiting dabbas in two deep crates that open only at the top:

- new dabbas always go **on top of crate A**;
- a dabba is given out from **the top of crate B**;
- when a dabba is needed and **crate B is empty**, he first carries **every** dabba of crate A, top first, onto crate B. Each dabba carried is **1 move**. Then the oldest dabba is on top of B. While crate B still has dabbas, crate A is not touched.

The dabbas are numbered `1, 2, 3, ...` in the order they arrive. The trains bring them in huge batches, so the commands are:

- `+ k`: `k` new dabbas arrive, one after another;
- `- k`: the `k` oldest dabbas are given out, one after another. At least `k` dabbas are always waiting;
- `?`: a delivery boy asks for the number of the oldest waiting dabba. To read it, it must be on top of crate B, so if B is empty, crate A is carried over first (those moves count). If no dabba is waiting at all, the answer is `EMPTY` and nothing moves.

**For every `?`, print the number of the oldest waiting dabba, or `EMPTY`. After the last command, print two numbers: the total number of moves, and the largest number of moves made during one single command.**

Write the functions `addDabbas(k)`, `removeDabbas(k)` and `peekOldest()` (in Python and C: `add_dabbas`, `remove_dabbas`, `peek_oldest`). `peekOldest()` returns `-1` when no dabba is waiting.

`k` can be `10^9`, so moving the dabbas one by one is far too slow. You only need to know **how many** dabbas are in each crate. The totals can pass `2^31`: use 64-bit integers.
