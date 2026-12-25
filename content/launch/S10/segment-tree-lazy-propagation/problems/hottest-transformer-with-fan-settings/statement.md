A substation has `n` transformers in a row. Transformer `i` starts at temperature `temp[i]`, and its cooling fan is at setting `fan[i]`, which is `0`, `1` or `2`.

While a transformer carries load, its temperature changes every hour by `rate[s]`, where `s` is its fan setting at that time. A rate can be positive (it heats), zero, or negative (it cools).

Then `q` operations happen, in order:

- `1 l r h`: every transformer from `l` to `r` carries load for `h` hours. Each one changes by `h` times the rate of its own setting.
- `2 l r s`: set the fan of every transformer from `l` to `r` to setting `s`. Temperatures do not change.
- `3 l r`: report the highest temperature among the transformers from `l` to `r`.

**Answer every operation of type 3.** Temperatures have no lower or upper limit.

Write the function `hottest(n, rate, temp, fan, ops)` that returns the answers in order. Each operation is a list `[type, l, r, x]`, where `x` is `h` or `s`, and `0` for type 3.
