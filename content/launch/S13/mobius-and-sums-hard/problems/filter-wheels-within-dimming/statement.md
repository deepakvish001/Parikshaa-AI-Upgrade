A laser lab builds round filter wheels. A wheel has `k` slots in a circle, and each slot holds one crystal filter. The **strength** of a filter is a whole number, at least `1`. A filter of strength `s` makes the light `s` times weaker, so a filter of strength `1` is just clear glass.

The light goes through all `k` filters one after another. So the wheel makes it weaker by the **product** of all the strengths. The lab allows only wheels where this product is at most `n`.

Two wheels are **the same** if you can turn one of them to get the other. A wheel cannot be flipped over.

**Count the different wheels with `k` slots and a product of at most `n`.** Give the answer modulo `10^9 + 7`.

For example, with `k = 3` and `n = 4` there are `5` wheels. Written around the circle, they are `1 1 1`, `1 1 2`, `1 1 3`, `1 1 4` and `1 2 2`.

Write the function `countWheels(k, n)` (in Python and C: `count_wheels`) that returns this number.
