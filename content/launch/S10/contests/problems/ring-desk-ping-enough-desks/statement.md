Count the steps with which a bot reaches at least `m` different desks.

- `n` desks are in a ring, numbered `0` to `n - 1`.
- With step `k` the bot pings desk `0`, then `k mod n`, then `2k mod n`, and so on. It stops just before pinging a desk a second time.
- A step is **wide** if it pings at least `m` different desks.

**Count the wide steps among `k = 1, 2, …, K`.** `K` may be much larger than `n`.

You get `t` independent questions. Write the function `countSteps(n, K, m)` (in Python and C: `count_steps`) that answers one of them.
