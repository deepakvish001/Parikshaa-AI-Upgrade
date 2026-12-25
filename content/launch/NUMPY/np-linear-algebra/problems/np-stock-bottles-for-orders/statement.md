A chemistry lab keeps `n` stock bottles. Each bottle holds a mix of the same `n` salts. `A[i][j]` is the grams of salt `i` in one cup of bottle `j`.

Today there are `k` orders. An order asks for exact grams of every salt: `B[r][i]` is the grams of salt `i` in order `r`. **For every order, find how many cups of each bottle to pour.** A cup count may be a fraction.

Write `cups_needed(A, B)`. `A` is an `n × n` NumPy array and `B` is a `k × n` array. Return a `k × n` array: row `r` holds the cups of bottles `1..n` for order `r`. The table `A` always allows exactly one answer.
