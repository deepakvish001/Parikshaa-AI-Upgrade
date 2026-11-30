Mrs. Kulkarni teaches maths at a school in Jaipur. For every class she has a list of test marks, written in roll number order. At the staff meeting she reads out only three marks from each list: the **first** mark, the **last** mark and the **middle** mark.

**For each class list, print the first, the last and the middle mark.**

The marks are stored in an array `a` of size `n`, with boxes `0` to `n - 1`. The middle mark is the one in box `(n - 1) / 2`, rounded down:

- `n = 5`: boxes `0 1 2 3 4`, the middle box is `(5 - 1) / 2 = 2`;
- `n = 4`: boxes `0 1 2 3`, the middle box is `(4 - 1) / 2 = 1`. With an even `n` there are two middle boxes, and we take the **left** one;
- `n = 1`: the only box `0` is the first, the last and the middle box.

Write three functions:

- `firstMark(a)` returns the first mark;
- `lastMark(a)` returns the last mark;
- `middleMark(a)` returns the middle mark.

The program around them reads every list and prints the three answers on one line, in the order first, last, middle. Every list has at least 1 mark.
