A mela stall has one big tub of laddoos in `n` flavours, with `a[i]` laddoos of flavour `i`. You pick laddoos while blindfolded, so you cannot choose and you see the flavours only at the end.

In a challenge `(t, r)` you win if you hold **at least `r` laddoos of each of at least `t` different flavours**.

**For every challenge, find the smallest number of laddoos to pick that wins for certain**, whatever laddoos your hand happens to take. If even the whole tub does not win, the answer is `-1`. Every challenge starts again with a full tub.

Write the function `fewestPicks(a, queries)` (in Python and C: `fewest_picks`) that returns one answer per challenge.
