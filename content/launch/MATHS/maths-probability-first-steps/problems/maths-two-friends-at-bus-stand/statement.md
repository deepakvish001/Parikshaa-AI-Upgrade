Ravi arrives at a random moment between minute `0` and minute `P`, and Meena between minute `0` and minute `Q` (every instant is equally likely, not only whole minutes, and independently). Ravi waits `a` minutes and leaves; Meena waits `b` minutes. They meet if the later one arrives before the earlier one has left (arriving exactly at that instant counts).

**For each test case, print the probability that they meet, as a fraction `p q` in lowest terms.**

Picture every pair of times as a point of a `P × Q` rectangle; the probability is the area of the good points divided by `P · Q`.

Write the function `meetChance(P, Q, a, b)` (in Python and C: `meet_chance`) that returns `p` and `q`.
