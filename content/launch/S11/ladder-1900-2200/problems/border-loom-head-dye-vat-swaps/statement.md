A sari border is a row of `n` knots, each red `R`, green `G` or blue `B`. Process `q` orders that recolour parts of it, or ask in which state a small loom head ends after reading a part.

The head reads knots from left to right. It has `s` states, numbered `0` to `s-1`. A table gives, for each state and colour, the state after reading one knot.

- `1 l r abc`: exchange colours in knots `l..r`. Every red knot there becomes colour `a`, every green one `b`, every blue one `c`. The word `abc` holds `R`, `G` and `B` once each.
- `2 l r x`: put the head in state `x`, let it read knots `l..r`, and **report the state it ends in**. The border does not change.

**Answer every order of the second kind.**

Write the function `runHead(table, border, orders)` (in Python and C: `run_head`) that returns the reported states in order.
