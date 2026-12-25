A hostel has to move `n` boxes to the new block. The boxes stand in a line, and they must go **in this order**. One trip takes some boxes from the front of the line, one after another, at least one.

A helper walks with the cart. In every trip he carries the **heaviest box of that trip** by hand, so only the other boxes are put on the cart. The **load** of a trip is the total weight of its boxes minus the weight of its heaviest box. If two boxes are equally heavy, he carries only one of them.

The warden allows at most `k` trips. **Find the smallest weight limit of the cart such that all boxes can be moved and no load is more than the limit.**

Write the function `minCartLimit(w, k)` (in Python and C: `min_cart_limit`) that returns this limit.
