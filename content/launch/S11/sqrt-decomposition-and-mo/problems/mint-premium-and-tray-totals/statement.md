A coin museum has `n` coins in a row of trays. The coin in tray `i` was struck at mint `mint[i]` and has a book value of `value[i]` rupees.

Then `q` events happen, one after another:

- `1 m d`: collectors now love mint `m`. **Every** coin of mint `m`, wherever it is, gains `d` rupees.
- `2 l r`: the insurance officer asks for the total book value of trays `l` to `r`.

**For every event of type 2, find that total at that moment.**

Write the function `trayTotals(value, mint, events)` (in Python and C: `tray_totals`) that returns the totals in order.
