Find the planks that are used in **every** way of making exactly width `w`.

- There are `n` planks. Plank `i` is `a[i]` inches wide. Planks are never cut.
- A **filling** is a set of planks whose widths add up to exactly `w`.
- A plank is **needed** if every filling uses it.

**Find all needed planks.** Two planks of the same width are still different planks.

Write the function `neededPlanks(w, a)` (in Python and C: `needed_planks`). It returns the numbers of the needed planks in increasing order, or says that there is no filling (`None` in Python, `-1` in the printed answer).
