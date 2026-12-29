A pot holds `v` litres and starts full with `x0` percent sugar. Every morning:

1. `b` litres of the mixed sherbet are taken out;
2. `b` litres of fresh sherbet are poured in and stirred.
 The fresh sherbet has `c1` percent sugar on days 1, 3, 5, ... and `c2` percent on days 2, 4, 6, ... .

After stirring, the pot's percent is the **weighted average**: `((v - b) * old + b * fresh) / v`.

**For each of `t` separate questions, find the sugar percent of the pot after `n` days.**

Write the function `sweetness(v, b, x0, c1, c2, n)` that returns this percent.
