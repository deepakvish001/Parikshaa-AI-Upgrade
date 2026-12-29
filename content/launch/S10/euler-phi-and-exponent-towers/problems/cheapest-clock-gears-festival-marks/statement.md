Buy the cheapest set of gears that can bring a clock hand to every festival mark.

- The clock has marks `1, 2, ..., p - 1`, where `p` is a prime. The hand rests on mark `1`.
- A shop sells `n` gears. Gear `i` has a number `g_i` and a price `c_i`. One pull of its rope moves the hand from `v` to `(v · g_i) mod p`.
- You may buy any set of gears and pull their ropes in any order, each as often as you like.
- There are `m` festival marks `t_1, ..., t_m`. For each, the hand starts again at `1` and must reach `t_j`.

**Find the smallest total price of a set that reaches every festival mark**, or print `-1` if even all `n` gears are not enough.

Write the function `cheapestGears(p, gears, price, targets)` (in Python and C: `cheapest_gears`) that returns this price.
