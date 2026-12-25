A carpenter has `n` boards, and board `i` is `a_i` cm long. His gluing press works in **jobs**. In one job it takes two **different** boards and glues a 1 cm block to one of them and a 2 cm block to the other. A board only gets longer.

**Make all boards the same length with as few jobs as possible, or say that it cannot be done.**

Jobs that are alike may be written together: a line `i j k` means `k` jobs in which board `i` gets the 1 cm block and board `j` gets the 2 cm block. Use at most `6n` such lines. Any best plan is accepted.

Write the function `equalBoards(a)` (in Python and C: `equal_boards`) that returns the number of jobs and the list of lines, or nothing (in Python `None`, in C `-1`) if the boards can never be equal. In C it writes the lines into `bi`, `bj`, `bk` and their number into `lines`, and returns the number of jobs.
