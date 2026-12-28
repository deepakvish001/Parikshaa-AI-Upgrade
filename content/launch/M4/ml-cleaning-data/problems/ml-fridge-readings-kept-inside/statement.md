Gurmeet's kirana shop in Ludhiana has a fridge for milk and cold drinks. A cheap sensor reads its temperature. Now and then the sensor jumps, and a wild reading spoils every sum made later. So each reading is kept inside a range from `lo` to `hi`:

- a reading below `lo` becomes `lo`,
- a reading above `hi` becomes `hi`,
- every other reading stays as it is, also one that is exactly `lo` or `hi`.

The new thing here is comparing a whole array with one number: `readings < lo` gives an array of `True` and `False`, and its `sum()` counts the `True` ones.

**Write `keep_inside(readings, lo, hi)`.** `readings` is a 1-D array; `lo` and `hi` are floats with `lo ≤ hi`. Return three things: the new array, how many readings were raised to `lo`, and how many were lowered to `hi`.

When all readings of a case are written without a decimal point, `readings` holds whole numbers (`int64`). The bounds may still have decimals, and the new array must keep them. Do not change `readings`.
