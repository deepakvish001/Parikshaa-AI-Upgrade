In a board exam hall in Lucknow, students sit in one long row of `n` seats, numbered from 1 at the door to `n` at the far wall. To stop copying, the students at **odd** seats (seat 1, seat 3, seat 5, ...) get question paper set A. The invigilator needs their roll numbers, in seat order, to hand out the papers.

**Print the roll numbers of the students at seats 1, 3, 5, and so on.**

The roll numbers are stored in an array `a` of size `n`, where seat 1 is box `0`, seat 2 is box `1`, and seat `s` is box `s - 1`. So the odd seats are the boxes `0, 2, 4, ...`.

Write the function `oddSeats(a)`. It returns a new array of size `(n + 1) / 2`, rounded down, with the roll numbers at the odd seats, seat 1 first. The program around it reads the input and prints that array on one line with single spaces.

There is always at least 1 seat, and seat 1 is always odd, so the answer is never empty. Two students can show the same roll number (a printing mistake on the hall ticket), so print every number you pick, repeats too.
