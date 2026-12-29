**Write `scaleReport(readings)`.** It returns an array of three numbers about a weighing scale's readings:

1. how many readings are `NaN`;
2. how many readings are `-0` (a plain `0` does not count);
3. how many times the display changed: the number of positions `i ≥ 1` where `readings[i]` is not the same value as `readings[i - 1]`.

"The same value" here means: `NaN` is the same as `NaN`, and `-0` is **not** the same as `0`.

The program around your function turns each word of the input into a number and prints your three numbers.
