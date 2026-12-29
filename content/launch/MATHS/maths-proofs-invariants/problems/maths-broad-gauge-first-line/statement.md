**Give an order of the stations that visits each exactly once, using first some `B` tracks and then some `M` tracks.**

- There are `n` stations, and **every pair** is joined by its own direct track, broad gauge (`B`) or metre gauge (`M`).
- You go from each station straight to the next one.
- Either part may be empty; the gauge changes **at most once**, and never back.

Such an order always exists, and any valid order is accepted.

Write the function `tourOrder(n, rows)` (in Python and C: `tour_order`) that returns the stations in order.
