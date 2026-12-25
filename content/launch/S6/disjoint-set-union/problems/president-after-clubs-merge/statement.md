A college has students with roll numbers `1` to `n`. At first each student has a club of their own and is its **president**. Three kinds of news arrive:

- `1 a b`: the clubs of `a` and `b` merge. The president of the club with **more members** leads the new club. If both clubs have the same number of members, the president with the **smaller roll number** leads. If `a` and `b` are already in one club, nothing happens.
- `2 x`: somebody asks who the president of the club of `x` is.
- `3 x`: the club of `x` holds an election, and `x` becomes its president.

**For every question of type `2`, print the roll number of the president.**

Write the function `presidents(n, news)` (in Python and C: `presidents`) that returns the answers in order.
