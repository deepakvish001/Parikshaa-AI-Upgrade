A packing godown has `n` leftover rolls of tape. Roll `i` is `rolls[i]` cm long. The packers need `k` strips, all of the **same length** `L`. Strips are never joined from two rolls.

The cutting machine is rough: every cut **between two strips** destroys `w` cm of tape. So `m` strips fit in one roll only if `m·L + (m − 1)·w` is at most its length. Tape left over at the end of a roll is thrown away, and that costs nothing.

**Find the largest length `L` for which at least `k` strips can be cut.** `L` need not be a whole number. If no length above `0` works, the answer is `0`.

Write the function `longestStrip(rolls, k, w)` (in Python and C: `longest_strip`) that returns `L`.
