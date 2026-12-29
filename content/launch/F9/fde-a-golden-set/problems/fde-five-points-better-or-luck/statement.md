The funder of a crop advice line pays for the next year if the new helper is **five points** better, say 85 percent instead of 80. Meera has 40 test questions. On 40 questions two lucky answers are five points. How many questions does she need?

She has a pilot: both versions answered the same questions. **Write `enough(pilot, points)`.** Each row of `pilot` has `kind`, `old` and `new`; the last two are `true` when that version answered well. `points` is the change to be seen, in points.

Let `m` be the number of rows, and `d` the change as a share, so 5 points are `0.05`. By a common rule of thumb, `n` questions are enough when a real change of that size is noticed about 8 times out of 10. There are two ways to test:

- `apart`: each version gets **its own** `n` questions. The luck of the draw comes in twice. Let `p` be `(good + 1) / (m + 2)`, where `good` counts the rows in which `old` is true. Enough is the smallest whole `n` with `n * d * d ≥ 16 * p * (1 - p)`.
- `same`: both versions answer **the same** `n` questions. Only the questions on which they differ bring luck in. Let `s` be `(differ + 1) / (m + 2)`, where `differ` counts the rows in which `old` and `new` are not equal. Enough is the smallest whole `n` with `n * d * d ≥ 8 * s`.

The `+ 1` and `+ 2` are there because a small pilot without a single failure does not prove that there are none.

Return a list of dicts: first one with the kind `"all"` for all rows, then one for each kind in alphabetical order, worked out from the rows of that kind alone. Each has `kind`, `have` (its `m`), `apart`, `same`, and `sees`: the smallest whole number of points from `1` to `100` for which `same` would be at most `have`, or `null` if there is none.

Work in whole numbers: a rounding error of a computer may ask for one question too many.
