Find the second from which the number of busy servers never changes again.

- There are `n` servers. Server `i` has a fixed **next server** `to[i]`, which may be `i` itself.
- At second `0` every server holds one job queue.
- In each second all servers act at once: each hands all the queues it holds to its next server.
- A server is **busy** at second `t` if it holds at least one queue at that moment.

**Find the smallest second `t` from which the number of busy servers stays the same forever, and that number.**

Write the function `steadyMoment(n, to)` (in Python and C: `steady_moment`) that returns both.
