Apply moves that shift a block of neighbouring acts, then print the final order.

`n` acts, numbered `1` to `n`, start in order `1, 2, ..., n`. A move picks the **block** from act `a` to act `b` (neighbours in the current order) and moves it, inside order unchanged, to **right after act `c`**. If `c = 0`, it goes to the **front**.

There are `m` moves. `a` comes before `b` (or `a = b`), and `c` is not in the block.

**Print the final running order.**

Write `moveBlock(a, b, c)` (in Python and C: `move_block`) that does one move in **O(1)**. Keep a **doubly linked list** (arrays `prv[k]` and `nxt[k]`), with sentinels at both ends.

> **Note:** A move changes arrows only at the four places where the block is cut out and put back; arrows inside it stay.
