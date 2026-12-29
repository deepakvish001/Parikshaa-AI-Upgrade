Work out how many test questions are needed to see that a new version is a given number of points better, and not just lucky.

The funder of a crop advice line pays on if the new helper is **five points** better. The line has a pilot: both versions answered the same few questions.

**Write `enough(pilot, points)`.** Each row of `pilot` has `kind`, `old` and `new`; the last two are `true` when that version answered well. `points` is the change to be seen, in points.

Let `m` be the number of rows, and `d` the change as a share, so 5 points are `0.05`. `n` questions are enough when a real change of that size is noticed about 8 times out of 10. There are two ways to test:

- `apart`: each version gets **its own** `n` questions. Let `p` be `(good + 1) / (m + 2)`, where `good` counts the rows in which `old` is true. Take the smallest whole `n` with `n * d * d ≥ 16 * p * (1 - p)`.
- `same`: both versions answer **the same** `n` questions. Let `s` be `(differ + 1) / (m + 2)`, where `differ` counts the rows in which `old` and `new` are not equal. Take the smallest whole `n` with `n * d * d ≥ 8 * s`.

**Return a list of dicts**: first one with the kind `"all"` for all rows, then one for each kind in alphabetical order, from the rows of that kind alone. Each has:

- `kind`;
- `have`: its `m`;
- `apart` and `same`: the two numbers of questions;
- `sees`: the smallest whole number of points from `1` to `100` for which `same` would be at most `have`, or `null` if there is none.

Work in whole numbers: a rounding error may ask for one question too many.
