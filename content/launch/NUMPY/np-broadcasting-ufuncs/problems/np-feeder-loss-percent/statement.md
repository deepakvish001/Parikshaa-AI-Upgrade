**Write `loss_report(sent, billed)`.** Both are `int64` arrays of shape `(f, m)`: units sent into each of `f` feeders in each of `m` months, and units billed. The loss percent is `100 * (sent - billed) / sent`. Return two `float64` arrays:

- `monthly`, shape `(f, m)`: the loss percent of every feeder and month;
- `overall`, shape `(f,)`: the loss percent of each feeder over all `m` months together, from its total sent and total billed units.

Where the sent units (of the month, or in total) are `0` (a shut feeder), both show `-1`. The program calls your function with NumPy set to **raise an error on any division by zero, even `0 / 0`**. Do not change the inputs.
