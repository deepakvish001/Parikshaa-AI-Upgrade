Orders are packed greedily into bags of capacity `K`. Find which order starts trip `t`.

- `n` orders are in a row. Order `i` has `w[i]` boxes. The bag holds at most `K` boxes, and `K` is small.
- A rider starting at order `l` with an empty bag takes orders `l, l+1, l+2, ...` in order. If the next order fits, he adds it. If not, he delivers, returns with an empty bag and puts it in. An order is never split.
- So trip 1 starts with order `l`, and each new trip starts with the order that did not fit.

Handle `q` queries in order:

- `1 i x`: from now on order `i` has `x` boxes.
- `2 l t`: **for a rider starting at order `l`, find the number of the order that starts trip `t`.** If there are fewer than `t` trips, the answer is `-1`.

Write the function `tripStarts(n, K, w, queries)` (in Python and C: `trip_starts`) that returns the answers of the queries of kind 2.
