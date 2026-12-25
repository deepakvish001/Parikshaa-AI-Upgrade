A farm weighs every sack of onions in kilograms. The trader has `m` increasing limits. The **grade** of a sack is the number of limits that are **less than or equal to** its weight, so the grades are `0` to `m`.

The farmer also wants a chart with `b` bars of width `w`. Bar `j` (from `0`) counts weights from `j * w` up to, but not including, `(j + 1) * w`. Only the **last bar also includes** its upper end `b * w`. Heavier sacks are not drawn.

**Write `sack_report(weights, limits, w, b)`.** `weights` and `limits` are integer arrays. Return three integer arrays: the number of sacks in each grade (`m + 1` values), the total kilograms in each grade (`m + 1` values) and the height of each bar (`b` values).
