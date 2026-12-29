Build the stack of pots with the largest total price without going over `W` kilograms.

- `n` pots stand in a row. Walk it **once, from left to right**.
- At each pot, either leave it or put it **on top** of the single stack. No going back, and no placing under others.
- Pot `i` has width `d[i]`, weight `w[i]` and price `p[i]`.
- A pot may be put only on a pot **at least as wide** as itself. The first pot can be any pot.
- The cart carries at most `W` kilograms.

**Return the largest total price. If no pot can be loaded, the answer is `0`.**

Write the function `richestStack(W, d, w, p)` (in Python and C: `richest_stack`) that returns this price.
