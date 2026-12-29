**Print the roll numbers at seats 1, 3, 5, and so on.**

The array `a` of size `n` holds roll numbers, seat 1 in box `0`, seat 2 in box `1`, seat `s` in box `s - 1`. So the odd seats are boxes `0, 2, 4, ...`.

Write `oddSeats(a)`. It returns a new array of size `(n + 1) / 2`, rounded down, with the roll numbers at the odd seats, seat 1 first. The surrounding program prints it on one line with single spaces.

There is at least 1 seat, so the answer is never empty. 2 students can show the same roll number, so print every number you pick, repeats too.
