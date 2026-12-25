A garden has `n` beds in a fixed order. Last year bed `i` had flowers of colour `old[i]`. This year the gardener has `n` pots. Pot `j` has colour `pots[j]`. The colours of this year need not match last year's colours or counts.

He puts one pot in every bed. **No bed may get the same colour as it had last year.**

**Count the different colour plans he can make,** modulo `1000000007`. A plan is the list of colours of beds 1 to n. Pots of the same colour look alike, so swapping them does not make a new plan.

Write the function `countReplantings(old, pots)` (in Python and C: `count_replantings`) that returns this count.
