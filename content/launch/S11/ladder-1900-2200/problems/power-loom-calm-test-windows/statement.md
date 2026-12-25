A power-loom shed in Bhiwandi has `n` looms in one long row. Loom `i` shakes with vibration `v[i]`.

An engineer asks `q` questions. Each question gives a part of the row from loom `l` to loom `r`, and a limit `x`. A **test window** is a block of looms standing next to each other, fully inside `l..r`, in which every loom has vibration at most `x`. A window may be a single loom.

**For each question, count the different test windows.** Two windows are different if they start or end at different looms.

Write the function `calmWindows(n, v, queries)` (in Python and C: `calm_windows`) that returns the answers in the order of the questions.
