An electricity board has `f` feeder lines. For each of `m` months it knows the units sent into a feeder (`sent`) and the units billed to homes on it (`billed`). The loss percent is `100 * (sent - billed) / sent`. A feeder that was shut got `0` units, and then there is no percent: the report shows `-1`.

**Write `loss_report(sent, billed)`.** Both are `int64` arrays of shape `(f, m)`. Return two `float64` arrays:

- `monthly`, shape `(f, m)`: the loss percent of every feeder and month;
- `overall`, shape `(f,)`: the loss percent of each feeder over all `m` months together, from its total sent and total billed units.

Both use `-1` where the sent units (of the month, or in total) are `0`. The program calls your function with NumPy set to **raise an error on any division by zero, even `0 / 0`**. Do not change the inputs.
