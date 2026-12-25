A mine has `n` caves. Cave `1` is at the mouth, and every other cave was dug from an older cave, with a tunnel between the two. So there is exactly one route between any two caves. One miner sits in every cave.

At the start all tunnels are open. Then `q` things happen, one after another:

- `1 u v`: rocks fall. After this, **every** tunnel on the route from `u` to `v` is blocked, also those that were open before.
- `2 u v`: a team clears the route from `u` to `v`. After this, **every** tunnel on it is open, however many times rocks fell there.
- `3 v`: the miners who can still walk to cave `v` meet there. A miner cannot pass a blocked tunnel.

In kinds `1` and `2`, the other tunnels stay as they are. If `u = v`, the route has no tunnel and nothing changes.

**For every line of kind `3`, find how many miners can come to cave `v`**, with the miner of cave `v` too. After the meeting all miners go back to their own caves.

Write the function `minersTogether(n, p, ops)` (in Python and C: `miners_together`) that returns the answers in order.
