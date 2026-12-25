A tailor has a long festival banner. It is a row of letters, the string `s`, one letter for each patch.

He wants to name one block of patches the **motif** of the banner. A motif of length `L` must appear **three times, with no patch shared** between the three copies:

- the first copy is the first `L` patches,
- the last copy is the last `L` patches,
- the middle copy lies fully between them.

The middle copy may touch the other two, but may not overlap them.

**Find the largest possible `L`, and the leftmost place where the middle copy can start** (positions start at 1). If no `L ≥ 1` works, the answer is `0 0`.

Write the function `bestMotif(s)` (in Python and C: `best_motif`) that returns the length and the start.
