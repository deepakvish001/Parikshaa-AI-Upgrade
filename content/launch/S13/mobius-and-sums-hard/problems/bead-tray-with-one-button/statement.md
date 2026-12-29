**Find the largest number of patterns with no two alike, modulo `10^9 + 7`.** A tray has `m` slots `0, 1, ..., m - 1`, each with one bead of one of `k` colours.

Pressing the button moves, all at once, the bead in slot `x` to slot `(g · x) mod m`. `g` and `m` have no common divisor except `1`, so every slot again holds one bead.

A **pattern** says which colour is in each slot. Two patterns are **alike** if one becomes the other by pressing the button some number of times (zero or more).

You may use any number of beads of each colour, and a pattern need not use all colours.

Write `countPatterns(m, g, k)` (in Python and C: `count_patterns`) that returns this number.
