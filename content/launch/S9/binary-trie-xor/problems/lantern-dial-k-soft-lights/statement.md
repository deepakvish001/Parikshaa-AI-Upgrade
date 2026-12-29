**Find the smallest possible limit `L`, and the smallest dial number `x` that reaches it.**

- There are `n` lanterns. Lantern `i` has a code `a_i`.
- All are wired to **one** dial. When the dial shows `x`, lantern `i` glows with brightness `a_i XOR x`.
- At least `k` lanterns must be soft: their brightness must be at most `L`.
- The dial may be set to any whole number `x ≥ 0`.

Write the function `softDial(n, k, a)` (in Python and C: `soft_dial`) that returns `L` and `x`.
