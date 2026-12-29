You get `t` ratios `a:b`, like `6:4`. For each one, **print the same ratio in lowest terms, as `p:q`**. A ratio is in lowest terms when no whole number bigger than 1 divides both sides. For example, `6:4` and `3:2` are the same ratio, and `3:2` is its lowest form.

Write a function `gcdOf(a, b)` with Euclid's rule. Then divide **both** sides by `gcdOf(a, b)`.

Keep the order: rice first, then dal. If a ratio is already in lowest terms, print it as it is. If `a` and `b` are equal, the answer is `1:1`.
