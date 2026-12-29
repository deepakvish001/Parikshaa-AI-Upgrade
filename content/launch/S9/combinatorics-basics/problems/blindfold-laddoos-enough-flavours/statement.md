**For every challenge `(t, r)`, find the smallest number of laddoos to pick that wins for certain.** If even the whole tub does not win, the answer is `-1`.

- A tub has `n` flavours, with `a[i]` laddoos of flavour `i`.
- You pick blindfolded, so you cannot choose and see the flavours only at the end.
- You win if you hold **at least `r` laddoos of each of at least `t` different flavours**.
- Every challenge starts again with a full tub.

Write the function `fewestPicks(a, queries)` (in Python and C: `fewest_picks`) that returns one answer per challenge.
