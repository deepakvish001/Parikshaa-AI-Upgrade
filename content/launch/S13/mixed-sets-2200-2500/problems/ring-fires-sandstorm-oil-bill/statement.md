On the round wall of a desert fort burn `n` signal fires. Fire `i` has `a[i]` litres of oil. Fires `i` and `i + 1` are next to each other, and fire `n` is next to fire `1`.

A sandstorm puts out the fires one by one until none is left. Each time, the next fire is chosen at random among the fires that still burn, all with the same chance.

At the moment **before** a fire goes out, look at its **chain**: the fire itself and all fires that can be reached from it by going to a neighbour that still burns, again and again, in both directions. If the oil of the fires in this chain adds up to `T`, the captain writes `T²` (`T · T`) in the report.

**Find the expected value of the sum of all `n` numbers in the report.** It is a fraction `P / Q`. Print it modulo `M = 998244353`, that is, the number `x` with `0 ≤ x < M` and `x · Q ≡ P (mod M)`.

Write the function `expectedReport(a)` (in Python and C: `expected_report`) that returns `x`.
