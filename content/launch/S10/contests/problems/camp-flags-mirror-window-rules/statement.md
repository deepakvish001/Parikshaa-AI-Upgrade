Repaint as few flags as possible so that all the rules hold.

- There are `n` flags in a row. Flag `i` has a colour, written as a small letter.
- There are `m` rules. Each rule is one length `k`: **every group of `k` neighbouring flags must read the same from left to right and from right to left.**
- All rules must hold at the same time. A flag may be repainted with any of the 26 colours.

**Find the smallest number of flags to repaint.**

Write the function `fewestRepaints(s, k)` (in Python and C: `fewest_repaints`), where `s` is the row of colours and `k` is the list of rule lengths.
