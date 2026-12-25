The jewellers' guild checks a long gold chain. One letter is punched on every link, so the chain reads as a string `s`. The guild has a list of `n` different **seal words**.

A clerk draws a circle around every stretch of links that reads exactly a seal word. Circles may overlap. Then the inspector rubs out every circle whose links all lie inside another circle. The circles are rubbed out judging by the full drawing of the clerk.

**For every seal word, find how many of its circles are left.**

Write the function `seenStamps(s, words)` (in Python and C: `seen_stamps`) that returns the `n` counts in the order of the words.
