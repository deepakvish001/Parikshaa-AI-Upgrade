A food delivery kitchen has `n` orders standing in a row. Order `i` has `w[i]` food boxes. The rider's bag holds at most `K` boxes, and `K` is small.

A rider may be asked to start at order `l`, with an empty bag. He takes orders `l, l+1, l+2, ...` one by one in this order. If the next order fits into the bag, he adds it. If it does not fit, he first leaves on a delivery, comes back with an empty bag, and then puts that order in. An order is never split. So trip 1 starts with order `l`, and every new trip starts with the order that did not fit.

The kitchen often changes orders. Handle `q` queries of two kinds, in order:

- `1 i x`: from now on order `i` has `x` boxes.
- `2 l t`: **for a rider who starts at order `l`, find the number of the order that starts his trip `t`.** If he makes fewer than `t` trips before the orders end, the answer is `-1`.

Write the function `tripStarts(n, K, w, queries)` (in Python and C: `trip_starts`) that returns the answers of the queries of kind 2.
