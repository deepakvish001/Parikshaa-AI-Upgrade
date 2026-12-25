There are `n` stalls in a **circle** around the mandi weighbridge. The ledger shows `a[i]` kilos of peas for stall `i`, and the union wants it to show `b[i]`. Stall `1` and stall `n` are neighbours.

Only one kind of entry is allowed. In one move you pick a stall; its number goes **down by 2** and each of its two neighbours goes **up by 1**. During the work a number in the ledger may be negative.

**Find the fewest moves that change the ledger from `a` to `b`, or `-1` if it cannot be done.**

Write the function `fewestMoves(n, a, b)` (in Python and C: `fewest_moves`).
