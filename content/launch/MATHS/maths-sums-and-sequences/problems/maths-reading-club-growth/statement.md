A hostel starts a reading club. On day `1`, `a` students join it. On every later day, the number of new students is `r` times the number that joined the day before. So the new students of the days are `a`, `a*r`, `a*r*r`, ... Nobody leaves. Adding such numbers is called a **geometric series**: every term is the one before it multiplied by the same value.

The hostel wants to know about `t` different clubs. **For each club, find the first day at the end of which the club has at least `goal` members.**

Write the function `firstDay(a, r, goal)` (in Python and C: `first_day`) that returns that day.
