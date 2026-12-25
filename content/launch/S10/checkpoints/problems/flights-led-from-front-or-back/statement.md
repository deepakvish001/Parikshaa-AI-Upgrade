For the passing-out parade, `n` cadets stand in one line. Cadet `i` has `a[i]` flying hours. The order of the line cannot change.

The commandant cuts the line into **flights**. A flight is a group of cadets who stand next to each other, and every cadet belongs to exactly one flight. A flight needs a leader, who marches at one of its two ends. So a flight is **allowed** only if its **first or its last** cadet has at least as many hours as every other cadet in that flight.

**Count the ways to cut the line so that every flight is allowed.** Two ways are different if some cut is in one and not in the other. A flight of one cadet is always allowed.

The count can be huge, so give it modulo `10^9 + 7`.

Write the function `countSplits(a)` (in Python and C: `count_splits`) that returns it.
