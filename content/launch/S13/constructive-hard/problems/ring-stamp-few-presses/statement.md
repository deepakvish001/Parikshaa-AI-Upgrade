A toy maker in Kondapalli makes wooden rings for children. A ring has `m` pegs in a circle, numbered `0` to `m - 1`. After peg `m - 1` comes peg `0` again.

He colours the pegs with a round stamp. The stamp has `n` teeth at the places `p[0], p[1], ..., p[n-1]`. Before each press he turns the stamp by some number `t` with `0 ≤ t < m`. The press then colours the pegs `(p[i] + t) mod m` for all `i`. A peg may be coloured many times.

The ink is enough for `K` presses.

**Choose at most `K` turns so that every peg is coloured at least once.** It is guaranteed that `K ≥ (m / n) · (1 + ln n) + 1`, where `ln` is the natural logarithm. This is always enough. You do not have to use the smallest number of presses. If there are several answers, print any one of them.

Write the function `stampRing(m, p, K)` (in Python and C: `stamp_ring`) that returns the turns.
