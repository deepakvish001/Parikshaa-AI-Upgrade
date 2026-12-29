There are `n` stock bottles of `n` salts: `A[i][j]` is the grams of salt `i` in one cup of bottle `j`. Each of `k` orders asks for exact grams: `B[r][i]` is the grams of salt `i` in order `r`. **For every order, find how many cups of each bottle to pour.** A cup count may be a fraction.

Write `cups_needed(A, B)`. `A` is an `n × n` NumPy array and `B` is a `k × n` array. Return a `k × n` array: row `r` holds the cups of bottles `1..n` for order `r`. `A` always allows exactly one answer.
