`n` coins stand in a row of trays; the coin in tray `i` is from mint `mint[i]` and is worth `value[i]` rupees. Then `q` events happen:

- `1 m d`: **every** coin of mint `m`, wherever it is, gains `d` rupees.
- `2 l r`: asks for the total value of trays `l` to `r`.

**For every event of type 2, find that total at that moment.**

Write the function `trayTotals(value, mint, events)` (in Python and C: `tray_totals`) that returns the totals in order.
