**For each miner, find the first day on which a walk from `a` to `b` flips the lamp an odd number of times, or `-1`.** A mine has `n` caves and no open tunnels. On day `d`, for `d = 1, 2, ..., m`, a two-way tunnel opens between `u[d]` and `v[d]` and stays open.

Each pass through a tunnel flips the miner's lamp; nothing else changes it.

There are `q` miners. Miner `j` starts in cave `a` with the lamp **on** and must arrive in `b` with it **off**. Caves and tunnels may be reused, and the walk may pass through `b` and go on. Tunnels opened up to that day, its own included, can be used.

If no walk exists even after day `m`, the answer is `-1`.

Write `lampDays(n, tunnels, miners)` (in Python and C: `lamp_days`) that returns the answers in order.
