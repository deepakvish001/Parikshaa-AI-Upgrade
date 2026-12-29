A blood bank watches the doors of its refrigerated trucks. One worker was too slow for all the messages, so somebody started ten. It was fast, and wrong: "door shut" of a truck was handled by worker 3 while "door open" of the same truck was still with worker 7, and the screen stayed on "open".

**Write the class `Dispatcher`.** It decides which message goes to a worker next. A message is a dict with `id` (a whole number that grows with every message) and `truck`.

- `add(message)`: a new message is waiting. They are added in the order of `id`.
- `next()`: a worker is free. Return the waiting message with the **smallest `id`** whose truck has **no** message with a worker right now, or `None` if there is none. The message you return is with that worker from now on.
- `done(message)`: the worker has finished this message.
- `failed(message)`: the worker could not do it. The message is waiting again, and it must be tried again **before every later message of its truck**. It keeps its `id` and so its place.

A single truck with a broken sensor can have 20,000 messages waiting, so `next()` must not look through the whole waiting list each time.

The program around your class plays the workers. In each second in which something happens, first the messages that end now are reported (`done` or `failed`), then new messages are added, and then every free worker calls `next()` until there is no free worker or you return `None`.
