Annapurna Canteen runs inside a college in Bhopal. At the end of every day, Meena didi writes the day's net amount in her register: `a[1], a[2], ..., a[n]` rupees. Most days are a profit, but some are a loss and have a negative amount: the day the fridge broke, the day of the free prasad, the long holiday when the stock went bad.

The bank will give the canteen a loan for a new tandoor if Meena didi can show a **streak**: some consecutive days `l..r` (with `l ≤ r`) whose total `a[l] + a[l+1] + ... + a[r]` is **at least `k`** rupees. The bank likes short streaks best, because they show that the canteen earns fast.

**Find the shortest streak with a total of at least `k`. Print its length and its first day.** If several streaks are equally short, print the one that starts earliest. If no streak reaches `k`, print `-1`.

The register has `t` seasons (test cases); answer each one on its own. Write the function `shortestStreak(a, k)` (in Python and C: `shortest_streak`) that returns the length and the first day for one season, with days counted from 1.

Because of the loss days, a longer streak can have a **smaller** total than a shorter one inside it. So the usual window that grows on the right and shrinks on the left does not work here. Totals can reach `10^10`, so use 64-bit integers.
