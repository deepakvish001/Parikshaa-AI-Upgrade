A small railway zone has `n` stations. **Every pair** of stations is joined by its own direct track. Each track is either broad gauge (`B`) or metre gauge (`M`).

An inspector wants to visit every station exactly once, going from each station straight to the next one. His trolley has broad wheels. It can be changed to metre wheels **at most once**, and never changed back. So the tracks he uses must be some `B` tracks first, followed by some `M` tracks. Either part may be empty.

**Give an order of the stations that he can follow.** Such an order always exists. Any valid order is accepted.

Write the function `tourOrder(n, rows)` (in Python and C: `tour_order`) that returns the stations in order.
