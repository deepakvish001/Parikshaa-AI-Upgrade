Find a row of heights whose notes are exactly `b_i`, or say that there is none.

- `n` pillars stand in a row with heights `1, 2, ..., n` in some order, each used once.
- For pillar `i`, `b_i` is the height of the **taller of its neighbours**, pillars `i-1` and `i+1`. The first and last pillar have one neighbour, so there it is that neighbour's height.

Any matching row is accepted.

Write the function `restoreHeights(b)` (in Python and C: `restore_heights`). **Return the heights from left to right, or an empty list (in C: `NULL`) if the notes are wrong.**
