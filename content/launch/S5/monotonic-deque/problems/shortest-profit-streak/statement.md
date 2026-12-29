You are given daily net amounts `a[1], a[2], ..., a[n]`; a loss day is negative. A **streak** is consecutive days `l..r` (`l ≤ r`) whose total `a[l] + a[l+1] + ... + a[r]` is **at least `k`**.

**Find the shortest streak. Print its length and its first day.** If several are equally short, print the earliest. If no streak reaches `k`, print `-1`.

There are `t` seasons (test cases); answer each on its own. Write the function `shortestStreak(a, k)` (in Python and C: `shortest_streak`) that returns the length and the first day for one season, with days counted from 1.

With loss days, a longer streak can have a **smaller** total than a shorter one inside it, so the usual grow-right, shrink-left window does not work. Totals can reach `10^10`: use 64-bit integers.
