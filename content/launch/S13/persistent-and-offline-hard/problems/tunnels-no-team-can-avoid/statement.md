A cave system has `n` caves, numbered `1` to `n`, and `m` tunnels, numbered `1` to `m`. Tunnel `i` joins the caves `a` and `b` and can be walked both ways. Two tunnels may join the same two caves.

Then `q` events happen, one after the other:

- `1 a b`: a new tunnel between `a` and `b` is dug. It gets the next free number: `m + 1`, then `m + 2`, and so on.
- `2 i`: tunnel `i` falls shut. It is open at this moment, and it never opens again.
- `3 a b`: a rescue team in cave `a` wants to reach cave `b`. How many open tunnels lie on **every** route from `a` to `b`?

If no route of open tunnels leads from `a` to `b`, the answer is `-1`. If `a = b`, the team stays where it is and the answer is `0`.

**Answer every event of kind 3.** All events are known from the start.

Write the function `weakTunnels(n, tunnels, events)` (in Python and C: `weak_tunnels`) that returns the answers in order.
