`n` exposures of a star measured brightness `a[i]`. **For every request `l r k`, find how many exposures of `l` to `r` are kept and the sum of their brightnesses.**

For a list of `c` numbers, its **middle value** is the number at position `⌈c / 2⌉` (counting from 1) after sorting the list.

Using only the exposures `l` to `r`:

1. Let `M` be the middle value of their brightnesses.
2. For every exposure in the stretch write down its distance `|a[i] - M|`. Let `D` be the middle value of these distances.
3. **Keep** exactly the exposures with `|a[i] - M| ≤ k × D`.

Requests do not change the data.

Write the function `clippedTotals(n, a, requests)` (in Python and C: `clipped_totals`) that returns both numbers for every request.
