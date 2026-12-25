A director wants one long scene in a single unbroken take. The scene is planned as `n` marks on the set. A take begins at mark `1` and succeeds when it reaches mark `n`. There are `m` paths, each from a mark to a mark with a **larger** number.

From a mark, filming on to the next mark takes `t[v]` minutes. The actors then end up at one of the marks that have a path from `v`, each with the same chance.

At any mark the director may instead shout **cut**: everyone walks back, which takes `r` minutes, and a new take begins at mark `1`. She decides after seeing which mark has been reached. A mark other than `n` with no path out of it is spoiled, and there she has to cut.

**Find the smallest possible expected (average) number of minutes until a take succeeds**, counting all the failed takes.

Write the function `takeMinutes(n, r, t, a, b)` (in Python and C: `take_minutes`), where path `i` goes from mark `a[i]` to mark `b[i]`. Your answer may differ from the right one by `10^-6`, absolute or relative.
