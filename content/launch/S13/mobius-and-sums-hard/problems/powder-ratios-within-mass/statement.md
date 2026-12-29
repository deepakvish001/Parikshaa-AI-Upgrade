**Find how many different ratios `x : y` are possible.** A copper scoop weighs `p` grams and a zinc scoop `q` grams. A **mix** uses `x` scoops of copper and `y` of zinc, whole numbers, both at least `1`.

The scale holds at most `n` grams, so a mix needs `p · x + q · y ≤ n`.

Only the ratio `x : y` matters: `2 : 4` and `1 : 2` are the same ratio. `1 : 2` and `2 : 1` are different, even if `p = q`.

Write `countRatios(n, p, q)` (in Python and C: `count_ratios`) that returns this number.
