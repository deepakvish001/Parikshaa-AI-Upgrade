**Write the class `OrderQueue`**, through which waiters hand orders to cooks. It holds only a few orders at a time, and it can be closed for the night without losing one.

- `OrderQueue(limit, cond)` starts empty and open. It holds at most `limit` orders. `cond` works like a `threading.Condition`; keep it, and use it as the only lock and the only place to sleep.
- `put(order)` adds an order at the end and returns `True`. While the queue is full, it sleeps. If the queue is closed, before the call or during the sleep, it returns `False` and the order is not added.
- `take()` removes the oldest order and returns it. While the queue is empty and open, it sleeps. **After closing, the orders that are left can still be taken.** Only when the queue is closed and empty does it return `None`.
- `close()` closes the queue, and nobody may stay asleep because of it. A second `close()` changes nothing.

Orders are whole numbers; `0` is an order too.

The program around the class is written for you. It makes every call in a thread of its own, one after the other. To keep the output fixed, only one thread runs at a time: those you wake get their turn one by one, in the order in which they fell asleep, before the next call is made. If your code waits in any other way, the program prints `STUCK`. If a method raises, the call prints `error`.
