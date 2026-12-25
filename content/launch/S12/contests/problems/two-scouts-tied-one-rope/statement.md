Two scouts, Asha and Bilal, cross a patch of jungle drawn as a grid with `R` rows and `C` columns. A cell `.` is free and a cell `#` is thick bush that nobody can enter.

They are tied by a rope of length `L`. At every moment, the rows and columns between them must satisfy `|row difference| + |column difference| ≤ L`. The rope slides over bushes, so only this number matters.

In one **step**, exactly one of the two scouts moves to a free cell next to their own (up, down, left or right). The two scouts can never be in the same cell.

**Find the fewest steps after which Asha stands on her flag and Bilal stands on his flag at the same time.** If this can never happen, the answer is `-1`.

Write the function `fewestSteps(grid, L, asha, bilal, flagA, flagB)` (in Python and C: `fewest_steps`).
