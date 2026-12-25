The hostel mess keeps sherbet in a pot of `v` litres. At the start the pot is full and has `x0` percent sugar.

Every morning the cook does two things:

1. he takes out `b` litres of the mixed sherbet,
2. he pours in `b` litres of fresh sherbet and stirs well.

The fresh sherbet has `c1` percent sugar on days 1, 3, 5, ... and `c2` percent sugar on days 2, 4, 6, ...

After stirring, the sugar percent of the pot is the **weighted average** of what stayed and what was poured: `((v - b) * old + b * fresh) / v`.

**For each of `t` separate questions, find the sugar percent of the pot after `n` days.**

Write the function `sweetness(v, b, x0, c1, c2, n)` that returns this percent.
