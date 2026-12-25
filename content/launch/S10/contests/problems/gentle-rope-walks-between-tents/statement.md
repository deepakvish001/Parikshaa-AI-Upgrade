The scouts have built `n` tree tents along a straight jungle trail. The tents are numbered `1` to `n`, they stand exactly 1 metre apart, and tent `i` is at height `h[i]` metres.

The scouts may tie a rope walk between two tents, but only if it is **gentle**: the difference of their heights must not be more than the distance between them along the trail. So tents `i` and `j` can be joined when `|h[i] - h[j]| ≤ |i - j|`.

Tents in the middle do not matter. The rope passes beside them.

**Count the pairs of different tents that can be joined.** The pair `(i, j)` and the pair `(j, i)` are the same pair.

Write the function `countRopes(n, h)` (in Python and C: `count_ropes`) that returns this count.
