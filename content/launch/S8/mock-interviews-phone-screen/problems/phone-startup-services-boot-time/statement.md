When a phone is switched on, it must start `n` services. Service `i` takes `t[i]` ms to start. There are `m` rules `a b`: service `b` can begin only **after** service `a` has finished.

The phone can start any number of services at the same time. A service begins at the moment all the services it waits for have finished. The phone is ready when all services have finished.

Some rules may form a circle. Then those services, and every service waiting for them, **never start**.

**Find the time at which the phone is ready. If some services never start, find how many.**

Write the function `bootTime(n, t, before, after)` (in Python and C: `boot_time`). It returns `(time, 0)` when all start, and `(-1, stuck)` otherwise.
