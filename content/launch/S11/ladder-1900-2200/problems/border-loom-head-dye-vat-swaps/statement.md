A sari border is a row of `n` knots, each red `R`, green `G` or blue `B`. A small loom head reads knots from left to right. It has `s` states, numbered `0` to `s-1`. A table says, for each state and each colour, the state after reading one knot.

The studio then works through `q` orders:

- `1 l r abc`: dye knots `l..r` again with exchanged vats. Every red knot there becomes colour `a`, every green one `b`, every blue one `c`. The word `abc` holds `R`, `G` and `B` once each.
- `2 l r x`: put the head in state `x`, let it read knots `l..r`, and **report the state it ends in**. The border does not change.

**Answer every order of the second kind.**

Write the function `runHead(table, border, orders)` (in Python and C: `run_head`) that returns the reported states in order.
