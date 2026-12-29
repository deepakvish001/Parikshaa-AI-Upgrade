**Find the fewest steps after which Asha stands on her flag and Bilal stands on his flag at the same time.** If this can never happen, the answer is `-1`.

- The jungle is a grid with `R` rows and `C` columns. A cell `.` is free and a cell `#` is thick bush that nobody can enter.
- The two are tied by a rope of length `L`. At every moment `|row difference| + |column difference| ≤ L` must hold.
- The rope slides over bushes, so only this number matters.
- In one **step**, exactly one of the two moves to a free cell next to their own (up, down, left or right).
- They can never be in the same cell.

Write the function `fewestSteps(grid, L, asha, bilal, flagA, flagB)` (in Python and C: `fewest_steps`).
