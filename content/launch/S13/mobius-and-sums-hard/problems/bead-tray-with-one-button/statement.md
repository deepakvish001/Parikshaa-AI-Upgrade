A lab robot has a tray with `m` slots, numbered `0, 1, ..., m - 1`. Each slot holds exactly one bead, and each bead has one of `k` colours.

The tray has one button. When you press it, all beads move at the same moment: the bead in slot `x` goes to slot `(g · x) mod m`. The number `g` has no common divisor with `m` except `1`, so after every press each slot again holds exactly one bead.

A **pattern** says which colour is in each slot. Two patterns are **alike** if you can start from one of them and get the other by pressing the button some number of times (zero or more).

**Find the largest number of patterns you can choose so that no two of them are alike.** You may use as many beads of each colour as you like, and a pattern need not use all colours. Give the answer modulo `10^9 + 7`.

Write the function `countPatterns(m, g, k)` (in Python and C: `count_patterns`) that returns this number.
