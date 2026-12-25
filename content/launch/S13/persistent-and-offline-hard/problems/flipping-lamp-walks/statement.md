An old mine has `n` caves, numbered `1` to `n`, and no open tunnels. On day `d`, for `d = 1, 2, ..., m`, one tunnel is opened between the caves `u[d]` and `v[d]`. Open tunnels stay open for ever and can be used in both directions.

The miners carry old lamps with a loose switch. Each time a miner walks through a tunnel, his lamp flips: it goes out if it was on, and it goes on if it was off. Nothing else changes the lamp.

There are `q` miners. Miner `j` starts in cave `a` with his lamp **on**, and he must arrive in cave `b` with his lamp **off**. He may walk as long as he likes, and he may use the same cave and the same tunnel many times. He may pass through `b` and go on.

**For each miner, find the first day on which such a walk is possible.** All tunnels opened up to that day can be used, that day's tunnel included. If no such walk exists even after day `m`, the answer is `-1`.

Write the function `lampDays(n, tunnels, miners)` (in Python and C: `lamp_days`) that returns the answers in order.
