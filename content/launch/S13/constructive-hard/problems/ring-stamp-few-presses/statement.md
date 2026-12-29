**Choose at most `K` turns of a stamp so that every peg of a ring is coloured at least once.** If there are several answers, print any one of them.

- The ring has `m` pegs in a circle, numbered `0` to `m - 1`. After peg `m - 1` comes peg `0` again.
- The stamp has `n` teeth at the places `p[0], p[1], ..., p[n-1]`.
- A press with turn `t` (`0 ≤ t < m`) colours the pegs `(p[i] + t) mod m` for all `i`. A peg may be coloured many times.
- It is guaranteed that `K ≥ (m / n) · (1 + ln n) + 1`, where `ln` is the natural logarithm. This is always enough.
- You do not have to use the smallest number of presses.

Write the function `stampRing(m, p, K)` (in Python and C: `stamp_ring`) that returns the turns.
