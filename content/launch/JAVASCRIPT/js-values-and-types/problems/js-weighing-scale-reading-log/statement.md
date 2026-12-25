A grain shop has a digital weighing scale. It saves every reading in a log. A reading is a JavaScript number, but two of them are unusual: the scale saves `NaN` when it cannot read the weight, and `-0` when something is pulled up from an empty pan. `-0` is a different sign from `0`: the shopkeeper wants to see it.

**Write `scaleReport(readings)`.** It returns an array of three numbers:

1. how many readings are `NaN`;
2. how many readings are `-0` (a plain `0` does not count);
3. how many times the display changed: the number of positions `i ≥ 1` where `readings[i]` is not the same value as `readings[i - 1]`.

"The same value" here means: `NaN` is the same as `NaN`, and `-0` is **not** the same as `0`.

The program around your function turns each word of the input into a number and prints your three numbers.
