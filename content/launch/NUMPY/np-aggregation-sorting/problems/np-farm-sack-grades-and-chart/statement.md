**Write `sack_report(weights, limits, w, b)`.** `weights` and `limits` are integer arrays; `limits` holds `m` increasing limits. Return three integer arrays: the number of sacks in each grade (`m + 1` values), the total kilograms in each grade (`m + 1` values) and the height of each chart bar (`b` values).

- The **grade** of a sack is the number of limits **less than or equal to** its weight, so grades are `0` to `m`.
- The chart has `b` bars of width `w`. Bar `j` (from `0`) counts weights from `j * w` up to, but not including, `(j + 1) * w`.
- Only the **last bar also includes** its upper end `b * w`. Heavier sacks are not drawn.
