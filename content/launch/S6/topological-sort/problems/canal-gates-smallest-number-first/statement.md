A canal has `n` gates, numbered `1` to `n`. The irrigation officer has `m` rules. A rule `u v` says: gate `u` must be opened **before** gate `v`.

The keeper opens one gate at a time. Every time, among the gates that he is allowed to open now, he opens the one with the **smallest number**. The rules never go round in a circle, so every gate gets opened.

**Print the order in which he opens the gates.**

Write the function `openOrder(n, rules)` (in Python and C: `open_order`) that returns this order.
