Dr. Nair mixes two powders. A scoop of copper powder weighs `p` grams, and a scoop of zinc powder weighs `q` grams. A **mix** uses `x` scoops of copper and `y` scoops of zinc, where `x` and `y` are whole numbers, both at least `1`.

Her scale can hold at most `n` grams, so a mix is possible only if `p · x + q · y ≤ n`.

The colour of a mix depends only on the ratio `x : y`. For example, `2 : 4` and `1 : 2` are the same ratio, and they give the same colour. The ratios `1 : 2` and `2 : 1` are different, even if `p = q`.

**Find how many different ratios `x : y` she can get.**

Write the function `countRatios(n, p, q)` (in Python and C: `count_ratios`) that returns this number.
