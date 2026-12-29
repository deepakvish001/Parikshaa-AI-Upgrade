On day `1`, `a` students join a club. On every later day the number of new students is `r` times the number that joined the day before: `a`, `a*r`, `a*r*r`, ... . Nobody leaves. Adding such numbers is a **geometric series**.

**For each of `t` clubs, find the first day at the end of which the club has at least `goal` members.**

Write the function `firstDay(a, r, goal)` (in Python and C: `first_day`) that returns that day.
