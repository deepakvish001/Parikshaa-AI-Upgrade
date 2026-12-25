A support floor has `n` desks in a ring, numbered `0` to `n - 1`. A reminder bot picks a **step** `k`. It pings desk `0`, then desk `k mod n`, then desk `2k mod n`, and so on. It stops just before it would ping a desk a second time.

The manager calls a step **wide** if the bot pings at least `m` different desks with it.

**Count the wide steps among `k = 1, 2, …, K`.** Note that `K` may be much larger than `n`.

You get `t` independent questions. Write the function `countSteps(n, K, m)` (in Python and C: `count_steps`) that answers one of them.
