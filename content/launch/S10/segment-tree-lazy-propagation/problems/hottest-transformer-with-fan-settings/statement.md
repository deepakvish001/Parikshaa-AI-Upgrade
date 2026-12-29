Under heating and fan changes, report the highest temperature in a range.

`n` transformers stand in a row. Transformer `i` starts at temperature `temp[i]`, with its fan at setting `fan[i]`, which is `0`, `1` or `2`. While carrying load, its temperature changes every hour by `rate[s]`, where `s` is its current setting. A rate can be positive, zero or negative.

There are `q` operations, in order:

- `1 l r h`: every transformer from `l` to `r` carries load for `h` hours, each changing by `h` times the rate of its own setting.
- `2 l r s`: set every fan from `l` to `r` to `s`. Temperatures do not change.
- `3 l r`: report the highest temperature from `l` to `r`.

**Answer every operation of type 3.** Temperatures have no lower or upper limit.

Write the function `hottest(n, rate, temp, fan, ops)` that returns the answers in order. Each operation is a list `[type, l, r, x]`, where `x` is `h` or `s`, and `0` for type 3.
