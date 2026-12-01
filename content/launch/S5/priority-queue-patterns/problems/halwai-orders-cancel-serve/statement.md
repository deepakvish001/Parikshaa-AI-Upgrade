Ramesh Halwai in Varanasi takes bulk sweet orders for weddings and pujas. Orders keep coming in all day, and some customers call back to cancel. Whenever a batch of sweets is ready, Ramesh gives it to the **biggest active order**, because that customer pays the most.

Orders are numbered 1, 2, 3, ... in the order they are added. You get `q` commands, one per line:

- `a x`: a new order for `x` rupees arrives. It gets the next number.
- `c id`: the customer of order `id` cancels. If that order was already served or already cancelled, **nothing happens**.
- `s`: a batch is ready. Serve the active order with the **largest amount**; if several have the same amount, the one with the **smaller number**. Print its number, and it is no longer active. If no order is active, print `EMPTY`.
- `n`: print the **number of active orders**, those neither served nor cancelled.

**Run the commands in order and print the answer to every `s` and `n` command, one per line.**

Write four functions: `addOrder(x)`, `cancelOrder(id)`, `serveNext()` (it returns the served number, or -1 for `EMPTY`) and `activeCount()`. In Python and C the names are `add_order`, `cancel_order`, `serve_next` and `active_count`.
