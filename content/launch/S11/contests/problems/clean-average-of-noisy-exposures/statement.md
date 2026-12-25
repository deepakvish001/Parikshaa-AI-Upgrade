A space telescope has taken `n` exposures of one star, one after another. Exposure `i` measured the brightness `a[i]`. Some exposures are spoiled by cosmic ray hits, so the team cleans every stretch of exposures before using it.

For a list of `c` numbers, its **middle value** is the number at position `⌈c / 2⌉` (counting from 1) after sorting the list.

A request `l r k` is cleaned like this, using only the exposures `l` to `r`:

1. Let `M` be the middle value of their brightnesses.
2. For every exposure in the stretch write down its distance `|a[i] - M|`. Let `D` be the middle value of these distances.
3. **Keep** exactly the exposures with `|a[i] - M| ≤ k × D`.

**For every request, find how many exposures are kept and the sum of their brightnesses.** Requests do not change the data.

Write the function `clippedTotals(n, a, requests)` (in Python and C: `clipped_totals`) that returns both numbers for every request.
