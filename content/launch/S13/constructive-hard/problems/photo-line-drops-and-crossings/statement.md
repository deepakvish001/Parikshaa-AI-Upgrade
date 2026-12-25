The `n` players of a chess club in Guwahati stand in one line for a photo. Their club ranks are the numbers `1` to `n`, all different. The photographer looks at the line from left to right and counts two things:

- a **drop** is a place where two neighbours stand and the left one has the larger rank;
- a **crossed pair** is any two players, neighbours or not, where the player further left has the larger rank.

For the line `3 1 2` there is 1 drop (`3 1`) and there are 2 crossed pairs (`3 1` and `3 2`).

**Find a line with exactly `d` drops and exactly `k` crossed pairs, or say that there is none.** If there are several lines, print any one of them.

Write the function `photoLine(n, d, k)` (in Python and C: `photo_line`) that returns the ranks from left to right.
