There are `n` hamlets on a hill, joined by `m` narrow lanes. A lane joins two hamlets, and no two lanes join the same pair.

The panchayat will make **every** lane one-way. No jeep may ever be able to leave a hamlet, follow the arrows and reach that hamlet again.

Hamlet `v` needs a parking yard whose size depends on how many lanes point **into** it. If `k` lanes point into it, the yard costs `yard[v][k]`. The price list is given for every `k` from `0` to the number of lanes at `v`. It can go up and down in any way.

**Choose the direction of every lane so that the total price of the yards is as small as possible, and find that total.**

Write the function `cheapestYards(n, lanes, yard)` (in Python and C: `cheapest_yards`) that returns this total.
