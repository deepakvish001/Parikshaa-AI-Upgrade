A register names `n` weavers and has `m` lines in order; line `i` is `(a, b, d)`: "weaver `a` had `d` rupees more savings than weaver `b`". **Count the stretches of lines that can be true.**

- A **stretch** is lines `l, l+1, ..., r` that stand one after another.
- A stretch **can be true** if some choice of savings for all weavers satisfies every line of the stretch at the same time.
- Savings may be any whole numbers, also negative ones.

Write the function `countStretches(n, lines)` (in Python and C: `count_stretches`) that returns this count.
