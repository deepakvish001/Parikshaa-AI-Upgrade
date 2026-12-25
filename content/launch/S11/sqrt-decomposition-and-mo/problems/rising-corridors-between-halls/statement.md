A coin museum has `n` halls and `m` **one-way** corridors. Corridor `i` leads from hall `from[i]` to hall `to[i]`. Each hall shows one coin, and the coin in hall `v` has the value `value[v]`.

A corridor is **rising** when the coin in the hall it leads **to** is worth strictly more than the coin in the hall it starts **from**.

The coins are replaced one after another, `q` times. Change `j` puts a coin of value `w[j]` in hall `x[j]`, and it stays there for all later changes.

**After every change, find the number of rising corridors.**

Several corridors may join the same two halls, in the same or in opposite directions, and each of them is counted on its own.

Write the function `risingCounts(value, from, to, x, w)` (in Python and C: `rising_counts`; Python calls the two lists `start` and `end`) that returns the `q` numbers.
