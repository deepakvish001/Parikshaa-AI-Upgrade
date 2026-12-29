Simulate a queue kept in two stacks, **A** and **B**, when items arrive and leave in huge batches.

- New boxes go **on top of A**, and a box is given out from **the top of B**.
- When a box is needed and **B is empty**, first carry **every** box of A, top first, onto B. Each box carried is **1 move**. While B has boxes, A is not touched.

Boxes are numbered `1, 2, 3, ...` as they arrive. Commands:

- `+ k`: `k` new boxes arrive, one after another;
- `- k`: the `k` oldest boxes are given out, one after another. At least `k` are always waiting;
- `?`: ask for the number of the oldest waiting box. It must be on top of B, so if B is empty, A is carried over first (those moves count). If no box is waiting, the answer is `EMPTY` and nothing moves.

**For every `?`, print the number of the oldest waiting box, or `EMPTY`. After the last command, print two numbers: the total number of moves, and the largest number of moves made during one single command.**

Write the functions `addDabbas(k)`, `removeDabbas(k)` and `peekOldest()` (in Python and C: `add_dabbas`, `remove_dabbas`, `peek_oldest`). `peekOldest()` returns `-1` when no box is waiting.

`k` can be `10^9`, so moving boxes one by one is too slow: you only need **how many** are in each stack. Totals can pass `2^31`: use 64-bit integers.
