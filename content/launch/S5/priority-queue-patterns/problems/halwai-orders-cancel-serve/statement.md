Orders are numbered 1, 2, 3, ... in the order they are added. Process `q` commands:

- `a x`: a new order for `x` rupees arrives and gets the next number;
- `c id`: order `id` is cancelled. If it was already served or cancelled, **nothing happens**;
- `s`: serve the active order with the **largest amount** (tie: **smaller number**). Print its number; it is no longer active. If none is active, print `EMPTY`;
- `n`: print the **number of active orders** (neither served nor cancelled).

**Print the answer to every `s` and `n` command, one per line.**

Write four functions: `addOrder(x)`, `cancelOrder(id)`, `serveNext()` (returns the served number, or -1 for `EMPTY`) and `activeCount()`. In Python and C the names are `add_order`, `cancel_order`, `serve_next` and `active_count`.
