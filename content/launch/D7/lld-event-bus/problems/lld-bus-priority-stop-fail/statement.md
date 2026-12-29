**Write the class `EventBus`**, which calls its handlers by priority, lets one of them stop the rest, and goes on when one of them fails.

The interface `Handler` is given. Its method `handle(event)` gets a word and returns `true` for "done, nobody after me gets this event" and `false` for "go on". It may also **throw an exception of any kind**. The class `Report(called, failed, stopped)` is given too.

- `subscribe(handler, priority)` returns the number of the subscription: `1`, `2`, `3` and so on in each bus. The same handler may subscribe again and gets a new number.
- `cancel(id)` ends a subscription. It returns `false` when `id` was never given or has already ended. Numbers are not used again.
- `publish(event)` calls the handlers, the **higher priority first**; at the same priority the older subscription first. It returns a `Report`.
- `failures()` returns the subscription numbers of all failures since the bus was made, the oldest first. A handler that failed twice is there twice, and a cancelled one stays in the list.

A handler that throws has failed: the bus notes its number and calls the next one. `publish` itself never throws. A handler that failed keeps its subscription.

In the `Report`, `called` counts every handler that was called, also the failed ones and the one that stopped the round; `failed` counts the failed ones; `stopped` is `true` when a handler returned `true`, even if it was the last one.

The caller may do what it likes with the list from `failures()`; the bus must not notice.
