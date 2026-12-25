A post office has two copies of each parcel record, typed by two systems. One system stores large numbers as `bigint`, the other as `number`. The clerk needs a comparison with the office's own rules.

**Write `sameRecord(a, b)`.** It returns `true` or `false`. A value can be a number, a bigint, a string, a boolean, `null`, `undefined`, or an array of such values.

- Two arrays match when they have the same length and match item by item, in order.
- `NaN` matches `NaN`.
- Two numbers match when they are equal, but `-0` and `0` do **not** match.
- A number and a bigint match when the number is a whole number with exactly the same value. `-0` matches no bigint.
- In every other case the two values must have the same type and be equal. So `"5"` does not match `5`, `null` does not match `undefined`, and an array matches only an array.

The program around your function builds the values and prints `SAME` or `DIFFERENT`.
