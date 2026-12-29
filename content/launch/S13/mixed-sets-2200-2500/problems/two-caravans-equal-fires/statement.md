**Count the good ordered pairs `(a, b)` with `a` from `1` to `A` and `b` from `1` to `B`.** Two caravans have `a` and `b` camels.

- Let `g` be the largest number such that both can be split into groups of exactly `g` camels with nobody left over.
- All camels of both stand in groups of `g`.
- The camp has exactly `g` fires, and **every fire must get the same number of whole groups**. If that works, `(a, b)` is good.

`(2, 6)` and `(6, 2)` are two pairs.

With `a = 6` and `b = 10`, `g = 2`. There are 3 + 5 = 8 groups for 2 fires, 4 at each, so the pair is good.

Write `countCamps(A, B)` (in Python and C: `count_camps`) that returns the number of good pairs.
