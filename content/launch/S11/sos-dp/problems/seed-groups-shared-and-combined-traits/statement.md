There are `n` packets and `m` nutrients, numbered `0` to `m - 1`; bit `j` of `a[i]` is `1` when packet `i` has nutrient `j`. A **group** is any **non-empty** set of packets. Each of `q` orders gives `x` and `y`. **For every order, count the matching groups modulo 1000000007.**

A group matches when:

- the nutrients found in **every** packet of the group are exactly the bits of `x`, and
- the nutrients found in **at least one** packet of the group are exactly the bits of `y`.

Equal packets are still different packets.

Write the function `exactGroups(m, a, orders)` (in Python and C: `exact_groups`) that returns the counts in the order given.
