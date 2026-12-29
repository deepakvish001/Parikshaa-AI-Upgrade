**Write the classes `Kitchen` and `Counter`** of a canteen, so that the kitchen knows nothing about the counter.

The counter gives dishes to the kitchen, and the kitchen must say when a dish is ready. If each class knew the other, that would be a circle. So the kitchen speaks only to the given interface `ReadyListener`, with one method, `ready(number)`. `Counter` implements it.

`Kitchen(stoves)`:

- `setListener(listener)`: from now on this listener is told. At first there is none, and then nobody is told.
- `cook(number, minutes)`: takes a dish. It starts at once if a stove is free, otherwise it waits. Waiting dishes start in the order in which they came.
- `passTime(minutes)`: this many minutes go by, **one after the other**. In each minute every dish on a stove cooks for one minute. Then the finished dishes leave their stoves, and `ready(number)` is called once for each, in the order in which they were given to `cook`. After that, waiting dishes start on the free stoves; they cook from the next minute on.
- `cooking()`: the numbers of the dishes on the stoves, in the order in which they were given to `cook`.

The listener may call `cook` while it is being told.

`Counter(kitchen)`:

- `order(table, minutes)`: orders one dish and returns its number: `1`, `2`, `3`, … **A table has at most one dish in the kitchen.** If it has none there, the dish is given to the kitchen now, otherwise it waits at the counter.
- `ready(number)`: this dish is served. If its table has a next dish waiting, that one is given to the kitchen at once. A number that this counter has not given to the kitchen is ignored.
- `served()`: a new list of the served numbers, first served first.
- `waiting(table)`: how many dishes of this table are ordered and not yet served.

The program connects the two with `setListener`. It may also put a listener of its own between them, which writes down each number and passes it on. It gives the kitchen dishes of its own with numbers from `5001` on, and it empties each list that it gets from `served()`.

In Python the methods are `set_listener` and `pass_time`.
