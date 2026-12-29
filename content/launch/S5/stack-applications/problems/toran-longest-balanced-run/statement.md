A toran is a string `s` of beads `(` `)` `[` `]` `{` `}`. A stretch of neighbouring beads is **balanced** when every opening bead is closed later by one of the same kind and pairs never cross: `([]{})` and `()[]` are balanced; `(]`, `([)]`, `(()` are not.

**For each of `t` torans, print the length of the longest balanced stretch and its start** (beads numbered from 1). On a tie, the leftmost. If no stretch is balanced, print `0 0`.

Write a function `longestBalanced(s)` (in Python and C: `longest_balanced`) that returns both. A toran can have 200000 beads, so checking every stretch or start is too slow: use one pass with a stack.
