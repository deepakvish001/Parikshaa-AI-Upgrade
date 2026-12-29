Count the miners who can walk to cave `v`, as tree paths get blocked and cleared.

- There are `n` caves. Cave `1` is at the mouth, and every other cave has a tunnel to the older cave it was dug from. One route joins any two caves.
- One miner sits in every cave. At the start all tunnels are open.

Then `q` things happen:

- `1 u v`: rocks fall. **Every** tunnel on the route from `u` to `v` is now blocked.
- `2 u v`: a team clears the route from `u` to `v`. **Every** tunnel on it is open, however many times rocks fell there.
- `3 v`: the miners who can still walk to cave `v` meet there. A miner cannot pass a blocked tunnel.

In kinds `1` and `2`, the other tunnels stay as they are. If `u = v`, the route has no tunnel and nothing changes.

**For every line of kind `3`, return how many miners can come to cave `v`**, counting cave `v`'s own miner. Afterwards everyone goes home.

Write `minersTogether(n, p, ops)` (in Python and C: `miners_together`) that returns the answers in order.
