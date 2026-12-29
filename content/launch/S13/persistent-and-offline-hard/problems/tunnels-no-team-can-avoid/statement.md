**For every event of kind `3`, find how many open tunnels lie on every route from `a` to `b`.** A system has `n` caves and `m` two-way tunnels, numbered `1` to `m`. Two tunnels may join the same caves.

Then `q` events happen:

- `1 a b`: a new tunnel is dug, numbered `m + 1`, `m + 2` and so on.
- `2 i`: tunnel `i` (open now) falls shut for ever.
- `3 a b`: count the open tunnels on **every** route from `a` to `b`.

If no route of open tunnels exists, the answer is `-1`. If `a = b`, it is `0`. All events are known from the start.

Write `weakTunnels(n, tunnels, events)` (in Python and C: `weak_tunnels`) that returns the answers in order.
