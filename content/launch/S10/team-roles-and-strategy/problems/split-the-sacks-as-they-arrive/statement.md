Meera and Kabir clean sacks of produce for their trading team. Lots arrive one by one. Lot `i` would take Meera `a[i]` minutes if she cleaned all of it, and Kabir `b[i]` minutes if he cleaned all of it.

A lot can be shared in **any fraction**: if Meera takes a part `x` of lot `i`, she spends `x · a[i]` minutes and Kabir spends `(1 − x) · b[i]` minutes on the rest. Both can work at the same time, even on two parts of one lot. Each member's time is the total of their own parts.

**After each arrival, find the smallest time in which the two can clean all lots that have arrived.** Plan afresh each time: the work starts at minute `0` with all those lots.

Write the function `splitTimes(a, b)` (in Python and C: `split_times`). It returns for each arrival the time as a fraction `(p, q)` in lowest terms. In C, write them into the arrays `p` and `q`.
