For the school annual day, Fatima ma'am has `n` acts, numbered `1` to `n`. At first they run in the order `1, 2, ..., n`. During rehearsals she keeps changing the running order, but always in the same way: she picks a **block** of acts that are next to each other in the current order, from act `a` to act `b`, and moves the whole block, in the same inside order, to **right after act `c`**. If `c = 0`, the block goes to the **front** of the show.

You get `m` such moves. In each one, `a` comes before `b` in the current order (or `a = b`, a block of one act), and `c` is not inside the block.

**Print the final running order.**

Write a function `moveBlock(a, b, c)` (in Python and C: `move_block`) that does one move in **O(1)**. Keep the order as a **doubly linked list** of acts (arrays `prv[k]` and `nxt[k]` for act `k` work well), with sentinels at both ends.

> **Note:** A move only changes the arrows at the four places where the block is cut out and put back in. The acts inside the block keep their arrows, however long the block is.
