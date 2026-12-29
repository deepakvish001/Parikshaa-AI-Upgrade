Count the different colour plans in which no bed gets the colour it had last year.

There are `n` beds in a fixed order. Last year bed `i` had colour `old[i]`. This year there are `n` pots, and pot `j` has colour `pots[j]`. This year's colours and counts need not match last year's.

One pot goes in every bed. **No bed may get the same colour as last year.**

A plan is the list of colours of beds 1 to n. Pots of the same colour look alike, so swapping them does not make a new plan. **Return the number of plans,** modulo `1000000007`.

Write the function `countReplantings(old, pots)` (in Python and C: `count_replantings`).
