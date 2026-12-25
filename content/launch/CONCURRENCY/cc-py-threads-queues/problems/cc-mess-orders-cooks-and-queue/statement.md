In the hostel mess several waiters put orders on a small rack, and several cooks pick them up. The rack is a `queue.Queue` that holds only a few orders.

**Write `serve_all(waiters, cooks, q, cook)`.** `waiters` is a list of order lists; every order is an integer.

- Each waiter is a thread that puts its orders into `q`, one by one.
- `cooks` threads take orders from `q` and call `cook(order)` for each.
- A negative order cannot be made: `cook` raises `ValueError`. That cook carries on with the next order.
- Call `q.task_done()` once for **every** item taken from `q`.

Return the number of orders that raised. When you return, every order has been given to `cook` exactly once, `q.unfinished_tasks` is `0`, and all your threads have ended. A program that can never go on prints `STUCK`.
