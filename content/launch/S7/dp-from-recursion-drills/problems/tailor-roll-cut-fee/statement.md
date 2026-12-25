Salim the tailor has a cloth roll that is `n` metres long. He sells it as pieces of whole metres. A piece of `len` metres sells for `price[len]` rupees, for every `len` from `1` to `k`. Longer pieces cannot be sold.

The **whole roll** must go into pieces. Every cut costs him `f` rupees, so `t` pieces need `t − 1` cuts.

**Find the most money he can have after paying for the cuts.** It can be negative.

Write the function `bestCloth(n, k, f, price)` (in Python and C: `best_cloth`) that returns this amount.
