Ravi and Meena want to meet at a bus stand before going to the fair. Time is counted in minutes from 4 pm. Ravi reaches at a random moment between minute `0` and minute `P`. Meena reaches at a random moment between minute `0` and minute `Q`. A random moment means every instant of the window is equally likely (not only whole minutes), and the two do not depend on each other.

Ravi waits `a` minutes after he arrives, then takes the bus. Meena waits `b` minutes after she arrives. So they meet if the later one arrives before the earlier one has left (arriving exactly at that instant counts).

**For each test case, print the probability that they meet, as a fraction `p q` in lowest terms.**

For two such times, picture every pair (Ravi's time, Meena's time) as a point of a `P × Q` rectangle. The probability is the area of the good points divided by `P · Q`.

Write the function `meetChance(P, Q, a, b)` (in Python and C: `meet_chance`) that returns `p` and `q`.
