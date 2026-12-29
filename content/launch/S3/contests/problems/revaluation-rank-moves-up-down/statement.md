**Count how many students have a better rank in the second list than in the first, and how many have a worse rank.**

`before` and `after` hold the marks of the same students in the first and the second list. Marks may have gone up, gone down, or stayed the same.

The **rank** of a student is 1 plus the number of students who have **strictly more** marks. So marks `90, 70, 70, 40` give ranks `1, 2, 2, 4`. A better rank is a smaller number.

Write the function `rankMoves(before, after)` (in Python and C: `rank_moves`) that returns the two counts.
