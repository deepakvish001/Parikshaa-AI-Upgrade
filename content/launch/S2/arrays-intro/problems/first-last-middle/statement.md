**For each of `t` lists, print the first, the last and the middle mark.**

The marks are in an array `a` of size `n`, boxes `0` to `n - 1`. The middle mark is in box `(n - 1) / 2`, rounded down:

- `n = 5`: boxes `0 1 2 3 4`, middle is `(5 - 1) / 2 = 2`;
- `n = 4`: boxes `0 1 2 3`, middle is `(4 - 1) / 2 = 1`, the **left** of the two middles;
- `n = 1`: box `0` is first, last and middle.

Write three functions:

- `firstMark(a)` returns the first mark;
- `lastMark(a)` returns the last mark;
- `middleMark(a)` returns the middle mark.

The surrounding program prints the three answers on one line, in the order first, last, middle. Every list has at least 1 mark.
