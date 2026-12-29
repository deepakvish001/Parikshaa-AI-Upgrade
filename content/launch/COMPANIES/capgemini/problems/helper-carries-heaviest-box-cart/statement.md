Find the smallest cart limit that moves `n` boxes, in their line order, in at most `k` trips. One trip takes some boxes from the front of the line, one after another, at least one.

A helper carries by hand **at most one box of weight up to `h`**. In every trip he takes the heaviest box of that trip **that weighs at most `h`**, and all other boxes go on the cart. If every box of the trip weighs more than `h`, he carries nothing. The **load** of a trip is the total weight of the boxes on the cart.

**Find the smallest weight limit of the cart such that all boxes can be moved and no load is more than the limit.**

Write the function `minCartLimit(w, k, h)` (in Python and C: `min_cart_limit`) that returns this limit.
