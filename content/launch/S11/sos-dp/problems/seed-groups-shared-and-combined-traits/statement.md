A soil lab has `n` fertiliser packets. There are `m` nutrients, numbered `0` to `m - 1`. Packet `i` is a number `a[i]`: bit `j` is `1` when it has nutrient `j`. Equal packets are still different packets.

The lab tests **groups**: any **non-empty** set of packets. Each of `q` orders gives two numbers `x` and `y`. A group matches the order when:

- the nutrients found in **every** packet of the group are exactly the bits of `x`, and
- the nutrients found in **at least one** packet of the group are exactly the bits of `y`.

**For every order, count the matching groups modulo 1000000007.**

Write the function `exactGroups(m, a, orders)` (in Python and C: `exact_groups`) that returns the counts in the order given.
