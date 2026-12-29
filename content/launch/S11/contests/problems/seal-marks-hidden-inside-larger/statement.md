A string `s` and `n` different **seal words** are given.

Draw a circle round every stretch of `s` that reads exactly a seal word; circles may overlap. Then rub out every circle whose letters all lie inside another circle. Circles are judged against the full first drawing.

**For every seal word, find how many of its circles are left.**

Write the function `seenStamps(s, words)` (in Python and C: `seen_stamps`) that returns the `n` counts in the order of the words.
