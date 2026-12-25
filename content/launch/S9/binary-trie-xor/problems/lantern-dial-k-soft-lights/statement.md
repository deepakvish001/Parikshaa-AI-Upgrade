A lantern stall at the Kartik mela has `n` lanterns. Lantern `i` has a code `a_i`. All of them are wired to **one** dial. When the dial shows the number `x`, lantern `i` glows with brightness `a_i XOR x`.

The night rule says that at least `k` lanterns must be soft: their brightness must be at most a limit `L`. The stall owner may set the dial to any whole number `x ≥ 0`, and wants the limit that is needed to be as small as possible.

**Find the smallest possible `L`, and the smallest dial number `x` that reaches it.**

Write the function `softDial(n, k, a)` (in Python and C: `soft_dial`) that returns `L` and `x`.
