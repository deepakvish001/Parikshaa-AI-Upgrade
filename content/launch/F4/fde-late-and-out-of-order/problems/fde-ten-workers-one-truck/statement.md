Hand out waiting messages to many workers, but never two of the same truck at once or out of order.

A blood bank watches the doors of its refrigerated trucks. Worker 3 handled "door shut" while "door open" of the same truck was still with worker 7, and the screen stayed on "open".

**Write the class `Dispatcher`.** A message is a dict with `id` (a whole number that grows with every message) and `truck`.

- `add(message)`: a new message is waiting. They are added in the order of `id`.
- `next()`: a worker is free. **Return the waiting message with the smallest `id`** whose truck has **no** message with a worker right now, or `None` if there is none. The returned message is with that worker from now on.
- `done(message)`: the worker has finished it.
- `failed(message)`: the worker could not do it. It is waiting again with the same `id`, and must be tried **before every later message of its truck**.

One truck with a broken sensor can have 20,000 messages waiting, so `next()` must not look through the whole waiting list each time.

The program around your class plays the workers. In each second in which something happens, first the messages that end now are reported (`done` or `failed`), then new messages are added, then every free worker calls `next()` until none is free or you return `None`.
