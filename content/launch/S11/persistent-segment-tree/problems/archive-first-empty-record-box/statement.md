There are boxes `1` to `n`, and edition `0` says every box is empty. Then come `q` orders. Order number `i` (from 1) takes an **older or latest** edition `v` with `0 ≤ v < i`, copies it, makes one change, and saves the result as edition `i`. Edition `v` itself never changes.

- `t = 1`: put a file into the empty box with the **smallest number that is at least `p`**. If there is no such box, nothing changes.
- `t = 2`: empty box `p`. If it is already empty, nothing changes.

**For every order with `t = 1`, find the box that receives the file, or `-1`.** Edition `i` exists even when nothing changed.

Write the function `freeBoxes(n, q, t, v, p)` (in Python and C: `free_boxes`) that returns these answers in order.
