A school test takes away quarter marks for wrong answers, so a score can be `12.75` or even `-2.25`. The old register has room for whole marks only. The rule of the school is: **write the score with its fraction cut off**, so `12.75` becomes `12` and `-2.25` becomes `-2`.

**Write `register_marks(scores)`.** `scores` is a one-dimensional `float64` array; every score is a whole number of quarters. Return a new `int64` array of the same length with the fraction of each score cut off. Do not change `scores`.

The program around your function prints the register, and then the total of what was cut, `sum(scores - register)`.
