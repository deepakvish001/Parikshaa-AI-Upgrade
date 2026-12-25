A stage crew dyes a backdrop made of cloth squares, in `h` rows and `w` columns. There are `k` dyes, and every square gets exactly one of them. A dye may be used any number of times, or not at all.

The designer has two rules:

1. Two squares that share a side must have **different** dyes.
2. Every `2 × 2` block of squares may show **at most three** different dyes.

**Count the backdrops that obey both rules**, modulo `1000000007`. Two backdrops are different if some square has a different dye. Turning the cloth does not make two backdrops equal.

Write the function `paintBackdrops(h, w, k)` (in Python and C: `paint_backdrops`) that returns this count.
