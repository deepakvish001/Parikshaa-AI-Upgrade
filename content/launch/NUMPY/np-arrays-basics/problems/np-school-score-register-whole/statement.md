**Write `register_marks(scores)`.** `scores` is a one-dimensional `float64` array; every score is a whole number of quarters. Return a new `int64` array of the same length with the **fraction of each score cut off**: `12.75` becomes `12` and `-2.25` becomes `-2`. Do not change `scores`.

The program around your function prints the register, and then the total of what was cut, `sum(scores - register)`.
