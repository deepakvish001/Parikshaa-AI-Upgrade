**For every question of type `2`, print the roll number of the president.**

Students have roll numbers `1` to `n`. At first each has a club of their own and is its **president**. Three kinds of news arrive:

- `1 a b`: the clubs of `a` and `b` merge. The president of the club with **more members** leads the new club. On equal size, the president with the **smaller roll number** leads. If `a` and `b` are already in one club, nothing happens.
- `2 x`: who is the president of the club of `x`?
- `3 x`: the club of `x` holds an election, and `x` becomes its president.

Write `presidents(n, news)` (in Python and C: `presidents`) that returns the answers in order.
