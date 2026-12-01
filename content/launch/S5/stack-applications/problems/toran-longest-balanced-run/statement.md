For the school's Onam fest, Shreya is stringing a long toran for the gate. Every bead has one of six shapes: `(` `)` `[` `]` `{` `}`. An opening bead and the closing bead of the **same kind** make a pair.

A stretch of beads next to each other is **balanced** when the beads can be paired up like brackets in maths: every opening bead is closed later by a bead of its own kind, and pairs never cross. For example `([]{})` and `()[]` are balanced; `(]`, `([)]` and `(()` are not.

Shreya wants to cut out the longest balanced stretch and hang it in the middle. **For each toran, print the length of the longest balanced stretch and the position where it starts** (beads are numbered from 1). If several stretches have the largest length, print the start of the leftmost one. If no stretch is balanced, print `0 0`.

Write a function `longestBalanced(s)` (in Python and C: `longest_balanced`) that returns the length and the start. A toran can have 200000 beads, so checking every stretch, or every start, is too slow: use one pass with a stack.
