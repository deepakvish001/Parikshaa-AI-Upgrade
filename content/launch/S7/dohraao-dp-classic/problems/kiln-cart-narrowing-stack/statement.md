Outside a kiln, `n` clay pots stand in a row. A worker walks the row **once, from left to right**, and builds a single stack on a cart. At each pot he either leaves it or puts it **on top** of the stack. He cannot come back to a pot, and he cannot put a pot under others.

Pot `i` has width `d[i]`, weight `w[i]` and price `p[i]`. A pot may be put only on a pot **at least as wide** as itself; the first pot can be any pot. The cart carries at most `W` kilograms.

**Find the largest total price of a stack he can build.** If no pot can be loaded, the answer is `0`.

Write the function `richestStack(W, d, w, p)` (in Python and C: `richest_stack`) that returns this price.
