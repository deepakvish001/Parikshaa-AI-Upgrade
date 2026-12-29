Run a stack of boxes that supports adding one and selling up to `k` from the top, and count the work.

- `add w`: put box `w` **on top** of the pile. This is **1 unit** of work.
- `sell k`: sell boxes **from the top**, one by one, until `k` are sold or the pile is empty. Each box really sold is **1 unit**. If the pile has fewer than `k`, sell them all; the missing ones cost nothing.

There are `q` commands. `k` can be as big as `10^9`, even when the pile holds 3 boxes.

**After all commands, print the total units of work. On a second line, print the number of the box on top of the pile, or `EMPTY` if the pile is empty.**

Write the functions `addBox(w)` and `sellBoxes(k)` (in Python and C: `add_box` and `sell_boxes`). `sellBoxes(k)` sells the boxes, adds their work to a counter, and returns how many boxes it sold.

The whole program must be fast. Do not loop `k` times.
