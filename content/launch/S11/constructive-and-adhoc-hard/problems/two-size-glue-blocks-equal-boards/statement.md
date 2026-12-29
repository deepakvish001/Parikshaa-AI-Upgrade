Make all `n` boards the same length with as few jobs as possible, or say that it cannot be done.

- Board `i` is `a_i` cm long.
- In one **job** the press takes two **different** boards and glues a 1 cm block to one and a 2 cm block to the other.

Jobs that are alike may be written together: a line `i j k` means `k` jobs in which board `i` gets the 1 cm block and board `j` the 2 cm block. Use at most `6n` such lines. Any best plan is accepted.

Write the function `equalBoards(a)` (in Python and C: `equal_boards`). **Return the number of jobs and the list of lines, or nothing (Python `None`, C `-1`) if the boards can never be equal.** In C write the lines into `bi`, `bj`, `bk`, their number into `lines`, and return the number of jobs.
