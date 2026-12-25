A temple clock has marks `1, 2, ..., p - 1`, where `p` is a prime. Its hand rests on mark `1`. A shop sells `n` gears. Gear `i` has a number `g_i` and a price `c_i`. With this gear fitted, one pull of its rope moves the hand from mark `v` to mark `(v · g_i) mod p`.

The priest may buy any set of gears. He may pull the ropes of the bought gears in any order, each as often as he likes. There are `m` festival marks `t_1, ..., t_m`. For each festival, the hand starts again at mark `1` and must be brought to mark `t_j`.

**Find the smallest total price of a set of gears with which every festival mark can be reached.** Print `-1` if even all `n` gears are not enough.

Write the function `cheapestGears(p, gears, price, targets)` (in Python and C: `cheapest_gears`) that returns this price.
