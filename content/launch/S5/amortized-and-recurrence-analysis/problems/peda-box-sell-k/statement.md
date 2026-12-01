At Gupta Sweets in Mathura, the fresh peda boxes are stacked in one tall **pile** on the counter. Each box has a number written on it. Shyam, the shop boy, can only reach the **top** of the pile.

The day has `q` commands:

- `add w`: a new box with number `w` comes from the kitchen. Shyam puts it **on top** of the pile. This is **1 unit** of work.
- `sell k`: a customer wants `k` boxes. Shyam sells boxes **from the top**, one by one, until `k` boxes are sold or the pile is empty. Each box he really sells is **1 unit** of work. If the pile has fewer than `k` boxes, he sells all of them and the customer takes what there is; asking costs nothing.

Customers at a festival ask for huge numbers, so `k` can be as big as `10^9`, even when the pile holds 3 boxes.

**After all commands, print the total units of work. On a second line, print the number of the box on top of the pile, or `EMPTY` if the pile is empty.**

Write the functions `addBox(w)` and `sellBoxes(k)` (in Python and C: `add_box` and `sell_boxes`). `sellBoxes(k)` sells the boxes, adds their work to a counter, and returns how many boxes it sold.

One `sell` can be expensive, but your whole program must still finish fast. Do not loop `k` times.
