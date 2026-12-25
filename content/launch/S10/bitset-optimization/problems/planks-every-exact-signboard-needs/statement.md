Harpreet is building a wooden signboard exactly `w` inches wide. She has `n` planks in her store, and plank `i` is `a[i]` inches wide. A **filling** is a set of planks whose widths add up to exactly `w`. Planks are never cut.

Before she lends planks to her neighbour, she wants to know which ones she must keep. A plank is **needed** if **every** filling uses it.

**Find all the needed planks.** Two planks of the same width are still two different planks.

Write the function `neededPlanks(w, a)` (in Python and C: `needed_planks`). It returns the numbers of the needed planks in increasing order, or says that there is no filling (`None` in Python, `-1` in the printed answer).
